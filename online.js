(() => {
  'use strict';

  const cfg = window.ESHGHE_CONFIG || {};
  const SUPABASE_URL = String(cfg.supabaseUrl || '').trim();
  const SUPABASE_KEY = String(cfg.supabaseAnonKey || '').trim();
  const EMAIL_DOMAIN = 'users.eshgh-abadi.app';
  const PHONE_KEY = 'eshghe-abadi:v3:cloudPhone';
  const PROFILE_CACHE_KEY = 'eshghe-abadi:v3:cloudProfile';

  const emailFor = phone => `${phone}@${EMAIL_DOMAIN}`;

  let client = null;
  let channel = null;
  let onChange = null;

  const Cloud = {
    enabled: false,
    myUid: null,
    myPhone: '',
    me: null,
    profiles: [],
    incomingLikes: new Set(),
    likesFromMe: new Set(),
    threads: {},
    posts: [],
  };

  function init() {
    if (!SUPABASE_URL || !SUPABASE_KEY || !window.supabase || typeof window.supabase.createClient !== 'function') return;
    try {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
      });
      Cloud.enabled = true;
    } catch {
      client = null;
      Cloud.enabled = false;
    }
  }

  function translate(message) {
    const m = String(message || '');
    if (/Invalid login credentials/i.test(m)) return 'شماره یا رمز عبور درست نیست';
    if (/User already registered|already been registered/i.test(m)) return 'این شماره قبلاً ثبت شده؛ از تب ورود وارد شو';
    if (/at least 6 characters/i.test(m)) return 'رمز عبور باید حداقل ۶ کاراکتر باشه';
    if (/Email not confirmed/i.test(m)) return 'تأیید ایمیل در Supabase روشنه؛ در داشبورد گزینهٔ Confirm email را خاموش کن';
    if (/Failed to fetch|NetworkError|fetch failed|Load failed/i.test(m)) return 'اتصال به سرور برقرار نشد؛ اینترنتت را چک کن';
    if (/duplicate key/i.test(m)) return 'این مورد از قبل ثبت شده';
    if (/row-level security/i.test(m)) return 'دسترسی سرور رد شد؛ SQL و RLS را دوباره اجرا کن';
    if (/relation .* does not exist/i.test(m)) return 'جدول‌های سرور ساخته نشده‌اند؛ فایل supabase-setup.sql را اجرا کن';
    return m || 'خطای ناشناخته در ارتباط با سرور';
  }

  function cacheProfile() {
    try {
      localStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify({ uid: Cloud.myUid, phone: Cloud.myPhone, profile: Cloud.me }));
    } catch { /* ignore */ }
  }

  function readCachedProfile() {
    try { return JSON.parse(localStorage.getItem(PROFILE_CACHE_KEY) || 'null'); } catch { return null; }
  }

  async function fetchMyProfile(uid) {
    const { data, error } = await client.from('profiles').select('*').eq('id', uid).single();
    if (error) throw error;
    return data;
  }

  Cloud.signUp = async ({ phone, password, name, age, city, bio, tags, img }) => {
    if (!client) return { ok: false, error: 'اتصال آنلاین فعال نیست' };
    const { data, error } = await client.auth.signUp({ email: emailFor(phone), password });
    if (error) return { ok: false, error: translate(error.message) };
    if (!data.session || !data.user) {
      return { ok: false, error: 'ورود خودکار بعد از ثبت‌نام نیاز به خاموش‌کردن «Confirm email» در Supabase دارد.' };
    }
    const row = { id: data.user.id, name, age, city, bio, tags, img, verified: false };
    const ins = await client.from('profiles').insert(row).select().single();
    if (ins.error) return { ok: false, error: translate(ins.error.message) };
    Cloud.myUid = data.user.id;
    Cloud.myPhone = phone;
    Cloud.me = ins.data;
    try { localStorage.setItem(PHONE_KEY, phone); } catch { /* ignore */ }
    cacheProfile();
    return { ok: true, profile: ins.data };
  };

  Cloud.signIn = async ({ phone, password }) => {
    if (!client) return { ok: false, error: 'اتصال آنلاین فعال نیست' };
    const { data, error } = await client.auth.signInWithPassword({ email: emailFor(phone), password });
    if (error) return { ok: false, error: translate(error.message) };
    try {
      const profile = await fetchMyProfile(data.user.id);
      Cloud.myUid = data.user.id;
      Cloud.myPhone = phone;
      Cloud.me = profile;
      try { localStorage.setItem(PHONE_KEY, phone); } catch { /* ignore */ }
      cacheProfile();
      return { ok: true, profile };
    } catch (e) {
      return { ok: false, error: 'پروفایل حسابت پیدا نشد. ' + translate(e.message || e) };
    }
  };

  Cloud.restore = async () => {
    if (!client) return null;
    let session = null;
    try { session = (await client.auth.getSession()).data.session; } catch { session = null; }
    if (!session || !session.user) return null;
    const uid = session.user.id;
    let phone = '';
    try { phone = localStorage.getItem(PHONE_KEY) || ''; } catch { /* ignore */ }
    try {
      const profile = await fetchMyProfile(uid);
      if (!phone) {
        const cached = readCachedProfile();
        phone = (cached && cached.phone) || (session.user.email || '').split('@')[0] || '';
      }
      Cloud.myUid = uid;
      Cloud.myPhone = phone;
      Cloud.me = profile;
      try { if (phone) localStorage.setItem(PHONE_KEY, phone); } catch { /* ignore */ }
      cacheProfile();
      return { profile, phone };
    } catch {
      const cached = readCachedProfile();
      if (cached && cached.uid === uid && cached.profile) {
        Cloud.myUid = uid;
        Cloud.myPhone = cached.phone || phone;
        Cloud.me = cached.profile;
        return { profile: cached.profile, phone: Cloud.myPhone };
      }
      return null;
    }
  };

  Cloud.signOut = async () => {
    Cloud.stop();
    const uid = Cloud.myUid;
    try { if (client) await client.auth.signOut(); } catch { /* ignore */ }
    if (Cloud.myUid && Cloud.myUid !== uid) return;
    Cloud.myUid = null;
    Cloud.myPhone = '';
    Cloud.me = null;
    Cloud.profiles = [];
    Cloud.incomingLikes = new Set();
    Cloud.likesFromMe = new Set();
    Cloud.threads = {};
    Cloud.posts = [];
    try {
      localStorage.removeItem(PHONE_KEY);
      localStorage.removeItem(PROFILE_CACHE_KEY);
    } catch { /* ignore */ }
  };

  Cloud.updateProfile = async patch => {
    if (!client || !Cloud.myUid) return { ok: false };
    const { data, error } = await client.from('profiles').update(patch).eq('id', Cloud.myUid).select().single();
    if (error) return { ok: false, error: translate(error.message) };
    Cloud.me = data;
    cacheProfile();
    return { ok: true, profile: data };
  };

  Cloud.like = async uid => {
    if (!client || !Cloud.myUid || !uid || uid === Cloud.myUid) return;
    if (Cloud.likesFromMe.has(uid)) return;
    Cloud.likesFromMe.add(uid);
    const { error } = await client.from('likes').insert({ from_id: Cloud.myUid, to_id: uid });
    if (error && !/duplicate key/i.test(error.message || '')) Cloud.likesFromMe.delete(uid);
  };

  function upsertPost(row) {
    if (!row || row.id == null) return;
    const i = Cloud.posts.findIndex(p => p.id === row.id);
    if (i === -1) Cloud.posts.unshift(row);
    else Cloud.posts[i] = row;
    Cloud.posts.sort((a, b) =>
      (Date.parse(b.created_at) || 0) - (Date.parse(a.created_at) || 0) ||
      (Number(b.id) || 0) - (Number(a.id) || 0));
  }

  Cloud.createPost = async ({ body, image }) => {
    if (!client || !Cloud.myUid) return { ok: false, error: 'اتصال آنلاین فعال نیست' };
    const row = { user_id: Cloud.myUid, body: body || '', image: image || null };
    const { data, error } = await client.from('posts').insert(row).select().single();
    if (error) return { ok: false, error: translate(error.message) };
    upsertPost(data);
    return { ok: true, post: data };
  };

  Cloud.deletePost = async id => {
    if (!client || !Cloud.myUid) return { ok: false, error: 'اتصال آنلاین فعال نیست' };
    const { error } = await client.from('posts').delete().eq('id', id).eq('user_id', Cloud.myUid);
    if (error) return { ok: false, error: translate(error.message) };
    Cloud.posts = Cloud.posts.filter(p => String(p.id) !== String(id));
    return { ok: true };
  };

  function normMsg(row) {
    const mine = row.sender === Cloud.myUid;
    const msg = { id: row.id, from: mine ? 'me' : 'them', ts: Date.parse(row.created_at) || Date.now() };
    if (row.kind === 'voice') {
      msg.type = 'voice';
      msg.audio = row.audio || '';
      msg.dur = row.dur || 0;
    } else {
      msg.text = row.body || '';
    }
    return msg;
  }

  function peerOf(row) {
    if (!Cloud.myUid) return null;
    if (row.user_a === Cloud.myUid) return row.user_b;
    if (row.user_b === Cloud.myUid) return row.user_a;
    return null;
  }

  function pushMsg(peer, row) {
    if (!peer) return null;
    const list = Cloud.threads[peer] || (Cloud.threads[peer] = []);
    if (list.some(m => m.id === row.id)) return null;
    const msg = normMsg(row);
    list.push(msg);
    list.sort((a, b) => a.ts - b.ts || (a.id || 0) - (b.id || 0));
    return msg;
  }

  Cloud.loadThread = async uid => {
    if (!client || !Cloud.myUid || !uid) return [];
    const [a, b] = [Cloud.myUid, uid].sort();
    const { data, error } = await client
      .from('messages')
      .select('*')
      .eq('user_a', a)
      .eq('user_b', b)
      .order('created_at', { ascending: true })
      .limit(500);
    if (error) throw error;
    const list = (Cloud.threads[uid] || []).slice();
    (data || []).forEach(row => {
      const msg = normMsg(row);
      if (!list.some(m => m.id === msg.id)) list.push(msg);
    });
    list.sort((a, b) => a.ts - b.ts || (a.id || 0) - (b.id || 0));
    Cloud.threads[uid] = list;
    return list;
  };

  Cloud.sendMessage = async (uid, payload) => {
    if (!client || !Cloud.myUid) throw new Error('offline');
    const [a, b] = [Cloud.myUid, uid].sort();
    const voice = payload.type === 'voice';
    const row = {
      user_a: a,
      user_b: b,
      sender: Cloud.myUid,
      kind: voice ? 'voice' : 'text',
      body: voice ? null : (payload.text || ''),
      audio: voice ? (payload.audio || null) : null,
      dur: voice ? (payload.dur || null) : null,
    };
    const { data, error } = await client.from('messages').insert(row).select().single();
    if (error) throw error;
    return pushMsg(uid, data) || normMsg(data);
  };

  async function loadAll() {
    const me = Cloud.myUid;
    const [profRes, likesRes, msgRes, postsRes] = await Promise.all([
      client.from('profiles').select('*').neq('id', me),
      client.from('likes').select('from_id,to_id').or(`from_id.eq.${me},to_id.eq.${me}`),
      client.from('messages').select('*').or(`user_a.eq.${me},user_b.eq.${me}`).order('created_at', { ascending: true }).limit(1000),
      client.from('posts').select('*').order('created_at', { ascending: false }).limit(100),
    ]);
    if (profRes.error) throw profRes.error;
    Cloud.profiles = profRes.data || [];
    Cloud.posts = postsRes.data || [];
    Cloud.incomingLikes = new Set();
    Cloud.likesFromMe = new Set();
    (likesRes.data || []).forEach(l => {
      if (l.to_id === me) Cloud.incomingLikes.add(l.from_id);
      if (l.from_id === me) Cloud.likesFromMe.add(l.to_id);
    });
    Cloud.threads = {};
    (msgRes.data || []).forEach(row => { pushMsg(peerOf(row), row); });
  }

  function subscribe() {
    if (!client || channel || !Cloud.myUid) return;
    channel = client.channel('eshghe-' + Cloud.myUid + '-' + Date.now());
    channel
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, payload => {
        const row = payload.new || {};
        const peer = peerOf(row);
        if (!peer) return;
        const msg = pushMsg(peer, row);
        if (msg && onChange) onChange('message', { peer, msg });
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'likes' }, payload => {
        const row = payload.new || {};
        if (!row.from_id || !row.to_id) return;
        if (row.to_id === Cloud.myUid && row.from_id !== Cloud.myUid) {
          Cloud.incomingLikes.add(row.from_id);
          if (onChange) onChange('like', { from: row.from_id });
        }
        if (row.from_id === Cloud.myUid) Cloud.likesFromMe.add(row.to_id);
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, payload => {
        const row = payload.eventType === 'DELETE' ? payload.old : payload.new;
        if (!row || !row.id || row.id === Cloud.myUid) return;
        Cloud.profiles = Cloud.profiles.filter(p => p.id !== row.id);
        if (payload.eventType !== 'DELETE') Cloud.profiles.push(row);
        if (onChange) onChange('profile', { uid: row.id });
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'posts' }, payload => {
        const row = payload.new || {};
        if (row.id == null) return;
        if (Cloud.posts.some(p => p.id === row.id)) return;
        upsertPost(row);
        if (onChange) onChange('post', { type: 'insert', post: row });
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'posts' }, payload => {
        const row = payload.old || {};
        if (row.id == null) return;
        Cloud.posts = Cloud.posts.filter(p => String(p.id) !== String(row.id));
        if (onChange) onChange('post', { type: 'delete', post: row });
      })
      .subscribe();
  }

  Cloud.start = async cb => {
    onChange = cb || null;
    if (!client || !Cloud.myUid) return;
    await loadAll();
    subscribe();
  };

  Cloud.stop = () => {
    if (channel && client) {
      try { client.removeChannel(channel); } catch { /* ignore */ }
    }
    channel = null;
    onChange = null;
  };

  init();
  window.Cloud = Cloud;
})();
