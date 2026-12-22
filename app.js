(() => {
  'use strict';

  /* ---------------- helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  const fa = v => String(v).replace(/\d/g, d => FA_DIGITS[+d]);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand = arr => arr[Math.floor(Math.random() * arr.length)];

  const P = {
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v4"/><path d="M8 21h8"/>',
    micOff: '<line x1="2" x2="22" y1="2" y2="22"/><path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"/><path d="M5 10v2a7 7 0 0 0 12 5"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><line x1="12" x2="12" y1="19" y2="22"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M12 8l1.7 3.4 3.8.6-2.7 2.7.6 3.8L12 16.7l-3.4 1.8.6-3.8-2.7-2.7 3.8-.6L12 8z"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    game: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.3"/><circle cx="15.5" cy="8.5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="8.5" cy="15.5" r="1.3"/><circle cx="15.5" cy="15.5" r="1.3"/>',
  };
  const icon = (name, size = 20) => `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]}</svg>`;
  const iconFill = (name, size = 20) => `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">${P[name]}</svg>`;
  const VERIFIED = `<svg class="verified" width="19" height="19" viewBox="0 0 24 24" aria-label="تأییدشده"><path fill="#4da6ff" d="M12 1.5l2.6 2 3.2-.3 1.2 3 2.8 1.6-.8 3.2.8 3.2-2.8 1.6-1.2 3-3.2-.3-2.6 2-2.6-2-3.2.3-1.2-3L2.2 15.4l.8-3.2-.8-3.2L5 7.4l1.2-3 3.2.3 2.6-2z"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const Cloud = window.Cloud || {
    enabled: false, myUid: null, myPhone: '', me: null,
    profiles: [], incomingLikes: new Set(), likesFromMe: new Set(), threads: {},
  };


  const ART_HEARTS = `<div class="empty-art"><svg width="124" height="124" viewBox="0 0 120 120" fill="none" aria-hidden="true"><defs><linearGradient id="eg-hearts" x1="0" y1="0" x2="120" y2="120"><stop stop-color="#ff4d7d"/><stop offset="1" stop-color="#ff9a5b"/></linearGradient></defs><circle cx="60" cy="60" r="54" fill="url(#eg-hearts)" opacity=".1"/><circle cx="60" cy="60" r="40" fill="url(#eg-hearts)" opacity=".16"/><path d="M60 84s-23-14-23-30a13 13 0 0 1 23-8.4A13 13 0 0 1 83 54c0 16-23 30-23 30z" fill="url(#eg-hearts)"/></svg></div>`;
  const ART_CHAT = `<div class="empty-art"><svg width="124" height="124" viewBox="0 0 120 120" fill="none" aria-hidden="true"><defs><linearGradient id="eg-chat" x1="0" y1="0" x2="120" y2="120"><stop stop-color="#ff4d7d"/><stop offset="1" stop-color="#ff9a5b"/></linearGradient></defs><circle cx="60" cy="60" r="54" fill="url(#eg-chat)" opacity=".1"/><circle cx="60" cy="60" r="40" fill="url(#eg-chat)" opacity=".16"/><path d="M38 44h44a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H58l-12 9v-9h-8a8 8 0 0 1-8-8V52a8 8 0 0 1 8-8z" fill="url(#eg-chat)"/><circle cx="49" cy="60" r="3" fill="#fff"/><circle cx="60" cy="60" r="3" fill="#fff"/><circle cx="71" cy="60" r="3" fill="#fff"/></svg></div>`;

  /* ---------------- data ---------------- */
  const DEMO_PROFILES = [
    {
      id: 'sara', name: 'سارا', age: 27, city: 'تهران', dist: '۲ کیلومتر', job: 'گرافیست',
      bio: 'عاشق قهوهٔ تلخ، غروب‌های تهران و فیلم‌های قدیمی. دنبال کسی‌ام که با هم بخندیم، سفر بریم و قصه بسازیم.',
      tags: ['کافه‌گردی', 'عکاسی', 'سینما'], img: 'assets/sara.png', verified: true, likesYou: true,
      opener: 'سلام! پروفایلت خیلی به دلم نشست 😊 راستش اولین بارمه اینجا یه کارت انقدر برام جذاب بوده.',
    },
    {
      id: 'negar', name: 'نگار', age: 25, city: 'تهران', dist: '۴ کیلومتر', job: 'دانشجوی ادبیات',
      bio: 'کتاب‌فروشی رو به هر مهمونی‌ای ترجیح می‌دم؛ ولی برای آدمِ درست، حتی تا کوه هم میام!',
      tags: ['کتاب', 'موسیقی', 'آشپزی'], img: 'assets/negar.png', verified: false, likesYou: false,
      opener: 'سلام! چه اسم قشنگی... از کدوم کتاب‌خونه شروع کردی؟ 📚',
    },
    {
      id: 'amir', name: 'امیر', age: 29, city: 'تهران', dist: '۵ کیلومتر', job: 'مهندس نرم‌افزار',
      bio: 'روزها کد می‌زنم، شب‌ها آشپزی می‌کنم. راوی خوبی برای قصه‌هات هستم؛ امتحان کن!',
      tags: ['آشپزی', 'فیلم', 'کافه'], img: 'assets/amir.png', verified: true, likesYou: true,
      opener: 'سلام! راستش وقتی کارتت رو دیدم گفتم این حتماً آدم باحالیه 😄 اهل کافه‌های دنج هستی؟',
    },
    {
      id: 'leila', name: 'لیلا', age: 26, city: 'بابلسر', dist: '۱۴۵ کیلومتر', job: 'عکاس',
      bio: 'دخترِ دریا. دنبال همسفری که چتر رو فراموش نکنه و از بارون لذت ببره 🌊',
      tags: ['دریا', 'سفر', 'عکاسی'], img: 'assets/leila.png', verified: false, likesYou: false,
      opener: 'سلام همسفر! اولین مقصد مشترکمون کجا باشه؟ 🌊',
    },
    {
      id: 'maryam', name: 'مریم', age: 29, city: 'کرج', dist: '۱۸ کیلومتر', job: 'معمار',
      bio: 'معمارم و عاشق گل‌ها و فضاهای آروم. آخر هفته‌ها یا باغم یا دامنهٔ کوه؛ تو کدوم؟',
      tags: ['معماری', 'طبیعت', 'یوگا'], img: 'assets/maryam.png', verified: true, likesYou: true,
      opener: 'سلام! پروفایلت خیلی اصیل بود. اهل پیاده‌روی عصرگاهی هستی؟ 🌿',
    },
    {
      id: 'parsa', name: 'پارسا', age: 27, city: 'تهران', dist: '۷ کیلومتر', job: 'نوازنده',
      bio: 'گیتار می‌زنم و آهنگ‌های قدیمی می‌خونم. شب‌های پشت‌بوم، چای دارچین و یه گفتگوی خوب.',
      tags: ['موسیقی', 'گیتار', 'شعر'], img: 'assets/parsa.png', verified: false, likesYou: false,
      opener: 'سلام! اگه یه آهنگ برات بزنم، کدوم رو انتخاب می‌کنی؟ 🎸',
    },
    {
      id: 'kian', name: 'کیان', age: 30, city: 'تهران', dist: '۳ کیلومتر', job: 'دامپزشک',
      bio: 'من و گلدی (سگم) دنبال هم‌قدمی برای پیاده‌روی‌های عصرگاهی و خنده‌های بی‌دلیل هستیم 🐾',
      tags: ['حیوانات', 'پیاده‌روی', 'آشپزی'], img: 'assets/kian.png', verified: true, likesYou: true,
      opener: 'سلام! گلدی سلام می‌رسونه 🐶 راستش کارتت خیلی به دلم نشست.',
    },
    {
      id: 'arash', name: 'آرش', age: 31, city: 'تهران', dist: '۹ کیلومتر', job: 'راهنمای تور',
      bio: 'کوه، صبحانهٔ نظامی و سکوت. دنبال کسی که صبح‌ها با هم بخندیم و عصرها با هم قدم بزنیم.',
      tags: ['کوهنوردی', 'کمپینگ', 'سفر'], img: 'assets/arash.png', verified: true, likesYou: false,
      opener: 'سلام! اولین کوهی که با هم فتح می‌کنیم کدوم باشه؟ ⛰️',
    },
  ];

  let PROFILES = DEMO_PROFILES.slice();

  const DEMO_POSTS = [
    { id: 'dp1', authorId: 'sara', body: 'امروز یه کافهٔ جدید کشف کردم که قهوه‌ش عالیه ☕ کی پایه که با هم بریم؟', ts: Date.now() - 42 * 60000 },
    { id: 'dp2', authorId: 'amir', body: 'شبِ بارونی و بوی قورمه‌سبزی... کاش یکی بود که شام رو با هم بخوریم 😄🍲', ts: Date.now() - 3 * 3600000 },
    { id: 'dp3', authorId: 'negar', body: 'یه کتاب قشنگ تموم کردم؛ آخرش گریه‌ام گرفت 📚 کسی اینجا کتاب‌باز هست؟', ts: Date.now() - 5 * 3600000 },
    { id: 'dp4', authorId: 'kian', body: 'گلدی امروز تو پارک کلی دوست پیدا کرد 🐶 من هنوز تنها برمی‌گردم!', ts: Date.now() - 22 * 3600000 },
    { id: 'dp5', authorId: 'leila', body: 'غروب کنار دریا هیچ‌وقت تکراری نمی‌شه 🌊✨', ts: Date.now() - 30 * 3600000 },
  ];

  const DEFAULT_USER = {
    name: 'آریا', age: 27, city: 'تهران',
    bio: 'عاشق موسیقی، پیاده‌روی‌های عصرگاهی و قهوه‌های دیرهنگام. اینجام تا کسی رو پیدا کنم که با هم قصه بسازیم.',
    tags: ['موسیقی', 'کافه‌گردی', 'سفر', 'فیلم'],
    img: 'assets/aria.png',
  };

  /* ---------------- state ---------------- */
  const ACCOUNTS_KEY = 'eshghe-abadi:v2:accounts';
  const SESSION_KEY = 'eshghe-abadi:v2:session';
  const STATE_PREFIX = 'eshghe-abadi:v2:state:';
  const PAIRS_KEY = 'eshghe-abadi:v2:pairs';
  const POSTS_KEY = 'eshghe-abadi:v2:posts';

  const stateKey = phone => STATE_PREFIX + phone;

  function freshState(seenWelcome = false) {
    return {
      user: { ...DEFAULT_USER },
      seenWelcome,
      swiped: {},
      likes: DEMO_PROFILES.filter(p => p.likesYou).map(p => p.id),
      matches: [],
      matchAt: {},
      chats: {},
      unread: {},
      onlineRead: {},
      postLikes: [],
      streak: 7,
      notif: true,
      coins: 250,
      blueTick: false,
      boostUntil: 0,
      lastGift: '',
      games: { ludoWins: 0, ludoPlays: 0, mafiaWins: 0, mafiaPlays: 0 },
    };
  }

  function readState(phone) {
    try {
      const raw = localStorage.getItem(stateKey(phone));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const base = freshState(false);
      return {
        ...base,
        ...parsed,
        user: { ...base.user, ...(parsed.user || {}) },
        swiped: parsed.swiped || {},
        likes: Array.isArray(parsed.likes) ? parsed.likes : base.likes,
        matches: Array.isArray(parsed.matches) ? parsed.matches : [],
        matchAt: parsed.matchAt || {},
        chats: parsed.chats || {},
        unread: parsed.unread || {},
        onlineRead: parsed.onlineRead || {},
        postLikes: Array.isArray(parsed.postLikes) ? parsed.postLikes : [],
        games: { ...base.games, ...(parsed.games || {}) },
      };
    } catch { return null; }
  }

  function writeState(phone, st) {
    try { localStorage.setItem(stateKey(phone), JSON.stringify(st)); } catch { /* ignore */ }
  }

  function loadAccounts() {
    try {
      const raw = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch { return []; }
  }

  function saveAccounts(list) {
    try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list)); } catch { /* ignore */ }
  }

  const findAccount = phone => loadAccounts().find(a => a.phone === phone) || null;

  function loadPairs() {
    try { return JSON.parse(localStorage.getItem(PAIRS_KEY) || '{}') || {}; } catch { return {}; }
  }

  function savePairs(pairs) {
    try { localStorage.setItem(PAIRS_KEY, JSON.stringify(pairs)); } catch { /* ignore */ }
  }

  function loadLocalPosts() {
    try {
      const raw = JSON.parse(localStorage.getItem(POSTS_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch { return []; }
  }

  function saveLocalPosts(list) {
    try { localStorage.setItem(POSTS_KEY, JSON.stringify(list)); } catch { /* ignore */ }
  }

  let state = freshState(true);
  let currentPhone = null;
  const saveState = () => { if (currentPhone) writeState(currentPhone, state); };

  let currentTab = 'discover';
  let chatWith = null;
  let matchTargetId = null;
  let confirmCb = null;
  let drag = null;
  let busy = false;
  let typingPending = 0;
  let authBusy = false;
  let postBusy = false;
  let postDraft = '';
  let postImage = '';
  let regAvatar = 'assets/aria.png';
  const regTags = new Set();

  /* ---------------- accounts & real-user profiles ---------------- */
  const userProfileId = phone => 'u:' + phone;
  const userPhoneOf = id => (typeof id === 'string' && id.startsWith('u:') ? id.slice(2) : null);
  const onlineIdOf = uid => 'o:' + uid;
  const onlineUidOf = id => (typeof id === 'string' && id.startsWith('o:') ? id.slice(2) : null);

  function accountToUser(acc) {
    return {
      name: acc.name,
      age: acc.age,
      city: acc.city,
      bio: acc.bio || 'سلام! تازه به عشق ابدی اومدم 👋',
      tags: acc.tags && acc.tags.length ? acc.tags : ['تازه‌وارد'],
      img: acc.img || 'assets/aria.png',
    };
  }

  function userToProfile(acc) {
    const u = accountToUser(acc);
    return {
      id: userProfileId(acc.phone),
      name: u.name, age: u.age, city: u.city,
      dist: '', job: 'عضو عشق ابدی',
      bio: u.bio, tags: u.tags, img: u.img,
      verified: !!acc.verified, likesYou: false,
      opener: 'سلام! خوشحالم که مچ شدیم 😊',
      phone: acc.phone, isUser: true,
    };
  }

  function refreshProfiles() {
    const others = loadAccounts()
      .filter(a => a.phone !== currentPhone && !(Cloud.enabled && a.cloud))
      .map(userToProfile);
    const online = Cloud.enabled && Cloud.myUid
      ? Cloud.profiles.filter(p => p && p.id && p.id !== Cloud.myUid).map(onlineToProfile)
      : [];
    PROFILES = [...DEMO_PROFILES, ...online, ...others];
  }

  function onlineToProfile(row) {
    return {
      id: onlineIdOf(row.id),
      uid: row.id,
      name: row.name, age: row.age, city: row.city,
      dist: '', job: 'عضو عشق ابدی',
      bio: row.bio || 'سلام! تازه به عشق ابدی اومدم 👋',
      tags: Array.isArray(row.tags) && row.tags.length ? row.tags : ['تازه‌وارد'],
      img: row.img || 'assets/aria.png',
      verified: !!row.verified, likesYou: false,
      opener: 'سلام! خوشحالم که مچ شدیم 😊',
      online: true, isUser: true,
    };
  }

  function cloudToAccount(row, phone) {
    return {
      phone,
      name: row.name,
      age: row.age,
      city: row.city,
      bio: row.bio || 'سلام! تازه به عشق ابدی اومدم 👋',
      tags: Array.isArray(row.tags) && row.tags.length ? row.tags : [],
      img: row.img || 'assets/aria.png',
      verified: !!row.verified,
      createdAt: row.created_at ? (Date.parse(row.created_at) || Date.now()) : Date.now(),
      cloud: true,
    };
  }

  function ensureLocalAccount(acc) {
    if (!acc || !acc.phone) return;
    const list = loadAccounts();
    const i = list.findIndex(a => a.phone === acc.phone);
    if (i === -1) list.push(acc);
    else list[i] = { ...list[i], ...acc };
    saveAccounts(list);
  }

  const deckEl = $('#deck');
  const emptyEl = $('#deck-empty');
  $('#deck-empty-art').innerHTML = ART_HEARTS;

  /* ---------------- deck ---------------- */
  const remainingDeck = () => PROFILES.filter(p => !state.swiped[p.id]);
  const profileById = id => PROFILES.find(p => p.id === id);

  function cardHTML(p, depth) {
    return `
      <article class="card${depth === 0 ? ' is-top' : ''}" data-id="${p.id}" data-depth="${depth}" style="--depth:${depth}">
        <img class="card-photo" src="${p.img}" alt="${esc(p.name)}" draggable="false" />
        <div class="card-shade"></div>
        <div class="stamp stamp-like">پسندیدم ❤</div>
        <div class="stamp stamp-nope">رد شد ✕</div>
        <div class="stamp stamp-super">ستاره ★</div>
        <div class="card-info">
          <div class="card-name-row">
            <h2>${esc(p.name)} <span>${fa(p.age)}</span></h2>
            ${p.verified ? VERIFIED : ''}
          </div>
          <p class="card-meta">${icon('pin', 13)} ${p.isUser ? `${esc(p.city)} • ${esc(p.job)}` : `${p.dist} از تو • ${esc(p.job)}`}</p>
          <p class="card-bio">${esc(p.bio)}</p>
          <div class="card-tags">${p.tags.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>
        </div>
      </article>`;
  }

  function renderDeck() {
    const deck = remainingDeck();
    if (!deck.length) {
      deckEl.innerHTML = '';
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    const visible = deck.slice(0, 3);
    deckEl.innerHTML = visible.slice().reverse()
      .map((p, idx) => cardHTML(p, visible.length - 1 - idx)).join('');
    const top = $('.card.is-top', deckEl);
    if (top) attachDrag(top);
  }

  function attachDrag(card) {
    card.addEventListener('pointerdown', onPointerDown);
    card.addEventListener('pointermove', onPointerMove);
    card.addEventListener('pointerup', onPointerUp);
    card.addEventListener('pointercancel', onPointerUp);
  }

  function onPointerDown(e) {
    const card = e.currentTarget;
    if (drag || busy || !card.classList.contains('is-top')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag = { card, startX: e.clientX, startY: e.clientY, dx: 0, dy: 0, pid: e.pointerId };
    card.classList.add('dragging');
    try { card.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  }

  function onPointerMove(e) {
    if (!drag || e.currentTarget !== drag.card) return;
    drag.dx = e.clientX - drag.startX;
    drag.dy = e.clientY - drag.startY;
    applyDragVisuals(drag);
  }

  function applyDragVisuals({ card, dx, dy }) {
    card.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx * 0.055}deg)`;
    const likeOp = clamp((dx - 24) / 70, 0, 1);
    const nopeOp = clamp((-dx - 24) / 70, 0, 1);
    const superOp = (dy < -30 && Math.abs(dx) < 90) ? clamp((-dy - 30) / 70, 0, 1) : 0;
    card.querySelector('.stamp-like').style.opacity = likeOp;
    card.querySelector('.stamp-nope').style.opacity = nopeOp;
    card.querySelector('.stamp-super').style.opacity = superOp;
    const next = card.previousElementSibling;
    if (next) {
      const p = clamp(Math.hypot(dx, dy) / 130, 0, 1);
      next.style.transform = `translateY(${(1 - p) * 8}px) scale(${1 - (1 - p) * 0.045})`;
      next.style.filter = `brightness(${1 - (1 - p) * 0.17})`;
    }
  }

  function onPointerUp(e) {
    if (!drag || e.currentTarget !== drag.card) return;
    const d = drag;
    drag = null;
    const { card, dx, dy } = d;
    card.classList.remove('dragging');
    let action = null;
    if (e.type !== 'pointercancel') {
      if (dy < -120 && Math.abs(dx) < 80) action = 'super';
      else if (dx > 105) action = 'like';
      else if (dx < -105) action = 'pass';
    }

    if (action) { flyOut(card, action); return; }

    card.classList.add('snap');
    card.style.transform = '';
    card.querySelectorAll('.stamp').forEach(s => { s.style.opacity = ''; });
    const next = card.previousElementSibling;
    if (next) { next.style.transform = ''; next.style.filter = ''; }
    setTimeout(() => card.classList.remove('snap'), 380);
  }

  function flyOut(card, action) {
    if (busy) return;
    busy = true;
    const stampSel = { like: '.stamp-like', pass: '.stamp-nope', super: '.stamp-super' }[action];
    const st = card.querySelector(stampSel);
    if (st) st.style.opacity = 1;
    card.classList.add('fly');
    let x = 0, y = 0, r = 0;
    if (action === 'like') { x = 560; y = -24; r = 20; }
    else if (action === 'pass') { x = -560; y = -24; r = -20; }
    else { y = -780; }
    card.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg)`;
    setTimeout(() => {
      busy = false;
      resolveAction(card.dataset.id, action);
    }, 270);
  }

  function triggerAction(action) {
    if (busy || drag || currentTab !== 'discover') return;
    const top = $('.card.is-top', deckEl);
    if (!top) return;
    flyOut(top, action);
  }

  /* ---------------- matching ---------------- */
  function resolveAction(id, action) {
    const p = profileById(id);
    if (!p || state.swiped[id]) return;
    state.swiped[id] = action;

    if (p.online) { handleOnlineSwipe(p, action); return; }
    if (p.isUser) { handleUserSwipe(p, action); return; }

    if (action !== 'pass') {
      const isMatch = action === 'super' || state.likes.includes(id);
      if (isMatch) createMatch(p);
      saveState();
      renderDeck(); renderLikes(); renderChats(); updateBadges(); refreshExplore();
      if (isMatch) showMatch(p, action === 'super');
      else toast(`به ${p.name} ابراز علاقه کردی 💗`, 'like');
      return;
    }

    saveState();
    renderDeck(); renderLikes(); renderChats(); updateBadges(); refreshExplore();
  }

  function handleUserSwipe(p, action) {
    let isMatch = false;
    if (action !== 'pass') {
      const myId = userProfileId(currentPhone);
      const other = readState(p.phone);
      if (other) {
        const theirs = other.swiped[myId];
        if (theirs === 'like' || theirs === 'super') {
          isMatch = true;
          if (!other.matches.includes(myId)) other.matches.push(myId);
          if (!other.matchAt) other.matchAt = {};
          other.matchAt[myId] = Date.now();
          writeState(p.phone, other);
        } else if (theirs !== 'pass' && !other.likes.includes(myId)) {
          other.likes.push(myId);
          writeState(p.phone, other);
        }
      }
      if (isMatch) {
        if (!state.matches.includes(p.id)) state.matches.push(p.id);
        if (!state.matchAt) state.matchAt = {};
        state.matchAt[p.id] = Date.now();
      }
    }
    saveState();
    renderDeck(); renderLikes(); renderChats(); updateBadges(); refreshExplore();
    if (action === 'pass') return;
    if (isMatch) showMatch(p, action === 'super');
    else toast(`به ${p.name} ابراز علاقه کردی 💗`, 'like');
  }

  function handleOnlineSwipe(p, action) {
    let isMatch = false;
    if (action !== 'pass') {
      Cloud.like(p.uid);
      if (Cloud.incomingLikes.has(p.uid) || state.likes.includes(p.id)) {
        isMatch = true;
        if (!state.matches.includes(p.id)) state.matches.push(p.id);
        if (!state.matchAt) state.matchAt = {};
        state.matchAt[p.id] = Date.now();
      }
    }
    saveState();
    renderDeck(); renderLikes(); renderChats(); updateBadges(); refreshExplore();
    if (action === 'pass') return;
    if (isMatch) showMatch(p, action === 'super');
    else toast(`به ${p.name} ابراز علاقه کردی 💗`, 'like');
  }

  /* ---------------- online sync ---------------- */
  const cloudMatchQueue = [];

  function syncCloudLikes() {
    if (!Cloud.enabled || !Cloud.myUid) return false;
    let changed = false;
    Cloud.incomingLikes.forEach(uid => {
      if (!uid || uid === Cloud.myUid) return;
      const id = onlineIdOf(uid);
      if (!state.likes.includes(id)) { state.likes.push(id); changed = true; }
      const s = state.swiped[id];
      const liked = s === 'like' || s === 'super';
      if (liked && !state.matches.includes(id)) {
        if (!state.matchAt) state.matchAt = {};
        state.matches.push(id);
        state.matchAt[id] = Date.now();
        changed = true;
        cloudMatchQueue.push({ id, viaSuper: s === 'super' });
      }
    });
    return changed;
  }

  function flushCloudMatches() {
    while (cloudMatchQueue.length) {
      if (anyLayerOpen() || $('#chat-view').classList.contains('open') || $('#games-view').classList.contains('open') || $('#welcome').classList.contains('open')) return;
      const next = cloudMatchQueue.shift();
      const p = profileById(next.id);
      if (!p) continue;
      showMatch(p, !!next.viaSuper);
      return;
    }
  }

  function onCloudChange(kind, data) {
    if (!Cloud.enabled || !Cloud.myUid) return;
    if (kind === 'post') {
      renderPostsFeed();
      return;
    }
    if (kind === 'message') {
      const id = onlineIdOf(data.peer);
      const p = profileById(id);
      const open = chatWith === id && $('#chat-view').classList.contains('open');
      if (open) markOnlineRead(data.peer);
      else if (data.msg && data.msg.from === 'them' && p && state.notif !== false) {
        toast(`پیام جدید از ${p.name} 💬`, 'like');
      }
      if (open) renderMessages();
      renderChats();
      updateBadges();
      return;
    }
    const changed = syncCloudLikes();
    if (kind === 'profile') {
      refreshProfiles();
      if (changed) saveState();
      renderAll();
      renderExplore();
      flushCloudMatches();
      return;
    }
    refreshProfiles();
    if (changed) saveState();
    renderDeck(); renderLikes(); renderChats(); renderProfile(); updateBadges(); refreshExplore();
    flushCloudMatches();
  }

  function startCloud() {
    const owner = currentPhone;
    Cloud.start(onCloudChange).then(() => {
      if (owner !== currentPhone || !Cloud.myUid) return;
      const changed = syncCloudLikes();
      refreshProfiles();
      if (changed) saveState();
      renderAll();
      renderExplore();
      flushCloudMatches();
    }).catch(() => {});
  }

  function likeBack(id) {
    if (busy) return;
    const p = profileById(id);
    if (!p || state.swiped[id]) return;
    resolveAction(id, 'like');
  }

  function createMatch(p) {
    if (!state.matchAt) state.matchAt = {};
    if (!state.matches.includes(p.id)) {
      state.matches.push(p.id);
      state.matchAt[p.id] = Date.now();
      state.chats[p.id] = [{ from: 'them', text: p.opener, ts: Date.now() }];
      state.unread[p.id] = (state.unread[p.id] || 0) + 1;
    } else if (!state.chats[p.id] || !state.chats[p.id].length) {
      state.chats[p.id] = [{ from: 'them', text: p.opener, ts: Date.now() }];
    }
  }

  function showMatch(p, viaSuper) {
    matchTargetId = p.id;
    $('#match-user-img').src = state.user.img;
    $('#match-user-img').alt = state.user.name;
    $('#match-other-img').src = p.img;
    $('#match-other-img').alt = p.name;
    $('#match-title').textContent = viaSuper ? 'ستاره‌ات جواب داد!' : 'تطبیق شدید!';
    $('#match-desc').innerHTML = viaSuper
      ? `ستارهٔ تو نظر <b>${esc(p.name)}</b> رو جلب کرد ✨<br>شما دو نفر برای هم ساخته شدید!`
      : `<b>${esc(state.user.name)}</b> و <b>${esc(p.name)}</b> همدیگه رو پسندیدید!<br>این شروع یه قصهٔ قشنگه 💞`;
    burstHearts();
    openLayer($('#match-modal'));
  }

  function burstHearts() {
    const wrap = $('#match-confetti');
    wrap.innerHTML = '';
    const chars = ['❤️', '💖', '💘', '✨', '💕', '🌸', '💗'];
    for (let i = 0; i < 28; i++) {
      const s = document.createElement('span');
      s.className = 'confetti-bit';
      s.textContent = rand(chars);
      s.style.left = `${Math.random() * 100}%`;
      s.style.fontSize = `${12 + Math.random() * 18}px`;
      s.style.setProperty('--dx', `${(Math.random() * 2 - 1) * 90}px`);
      s.style.setProperty('--dur', `${2.2 + Math.random() * 1.8}s`);
      s.style.setProperty('--delay', `${Math.random() * 1.1}s`);
      wrap.appendChild(s);
    }
  }

  const openLayer = el => { el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); };
  const closeLayer = el => { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); };
  const anyLayerOpen = () => $$('.modal.open, .sheet.open, .auth.open').length > 0;

  /* ---------------- likes view ---------------- */
  function renderLikes() {
    const pending = PROFILES.filter(p => state.likes.includes(p.id) && !state.swiped[p.id] && !state.matches.includes(p.id));
    const matched = PROFILES.filter(p => state.matches.includes(p.id));
    let html = `
      <header class="view-head">
        <div>
          <h1 class="view-title">سرنخ‌ها</h1>
          <p class="view-sub">${pending.length ? `${fa(pending.length)} نفر منتظر جواب توئن` : 'کسایی که بهت علاقه دارن اینجا میان'}</p>
        </div>
        <span class="count-pill">${iconFill('heart', 14)} ${fa(pending.length)}</span>
      </header>`;

    if (pending.length) {
      html += `<div class="likes-grid">` + pending.map(p => `
        <button class="like-card" type="button" data-like-id="${p.id}" aria-label="پسندیدن ${esc(p.name)}">
          <img src="${p.img}" alt="${esc(p.name)}" draggable="false" />
          <span class="lc-shade"></span>
          <span class="lc-heart">${iconFill('heart', 15)}</span>
          <span class="lc-info">
            <b>${esc(p.name)}، ${fa(p.age)}</b>
            <small>${p.isUser ? esc(p.city) : p.dist} • منتظرته</small>
            <span class="lc-cta">${iconFill('heart', 12)} پسندش کن</span>
          </span>
        </button>`).join('') + `</div>
        <p class="likes-note">با پسندیدن هر نفر، فوراً مچ می‌شید 💘</p>`;
    } else if (!matched.length) {
      html += `<div class="empty-state">
          ${ART_HEARTS}
          <h3>هنوز سرنخی نداری</h3>
          <p>برو کاوش کن و کارت‌ها رو پسند تا دیده بشی. شاید همین الان یه نفر منتظرته!</p>
          <button class="btn btn-primary" type="button" data-go-discover>شروع کاوش</button>
        </div>`;
    } else {
      html += `<div class="empty-inline">فعلاً سرنخ جدیدی نیست؛ ولی مچ‌های قشنگت منتظرتن 💞</div>`;
    }

    if (matched.length) {
      html += `
        <h3 class="sec-title">مچ‌های شما <span>${fa(matched.length)}</span></h3>
        <div class="match-row">
          ${matched.map(p => `
            <button class="match-pill" type="button" data-chat-id="${p.id}">
              <span class="mp-ava"><img src="${p.img}" alt="${esc(p.name)}" draggable="false" /></span>
              <span>${esc(p.name)}</span>
            </button>`).join('')}
        </div>`;
    }
    $('#view-likes').innerHTML = html;
  }

  /* ---------------- explore view ---------------- */
  const EXPLORE_TAGS = ['همه', 'سفر', 'موسیقی', 'کافه‌گردی', 'آشپزی', 'طبیعت', 'کتاب', 'عکاسی'];
  let exploreQuery = '';
  let exploreFilter = 'همه';

  function relationOf(id) {
    if (state.matches.includes(id)) return 'matched';
    const s = state.swiped[id];
    if (s === 'like' || s === 'super') return 'liked';
    if (s === 'pass') return 'passed';
    return 'none';
  }

  const normTag = s => String(s).replace(/[\u200c\u200f\u200e]/g, '').replace(/ي/g, 'ی').replace(/ك/g, 'ک').trim();

  function exploreList() {
    const q = normTag(exploreQuery).toLowerCase();
    return PROFILES.filter(p => {
      if (exploreFilter !== 'همه' && !p.tags.some(t => normTag(t) === normTag(exploreFilter))) return false;
      if (!q) return true;
      return normTag([p.name, p.city, p.job, p.bio, ...p.tags].join(' ').toLowerCase()).includes(q);
    });
  }

  function exploreStatusBadge(p) {
    const rel = relationOf(p.id);
    if (rel === 'matched') return `<span class="ex-status ex-matched">مچ شدید 💞</span>`;
    if (rel === 'liked') return `<span class="ex-status ex-liked">پسندیدی 💗</span>`;
    if (rel === 'passed') return `<span class="ex-status ex-passed">رد شده</span>`;
    if (state.likes.includes(p.id)) return `<span class="ex-status ex-admirer">منتظرته 💌</span>`;
    return '';
  }

  function renderExplore() {
    $('#view-explore').innerHTML = `
      <header class="view-head">
        <div>
          <h1 class="view-title">اکسپلور</h1>
          <p class="view-sub">همهٔ آدم‌های عشق ابدی، یک‌جا</p>
        </div>
        <span class="count-pill">${icon('search', 14)} ${fa(PROFILES.length)} پروفایل</span>
      </header>
      <div class="ex-search">
        ${icon('search', 17)}
        <input id="explore-q" type="text" inputmode="search" placeholder="جستجو: اسم، شهر، شغل یا علاقه‌مندی..." value="${esc(exploreQuery)}" maxlength="60" aria-label="جستجو در اکسپلور" />
      </div>
      <div class="ex-chips" id="explore-chips" aria-label="فیلتر علاقه‌مندی‌ها">
        ${EXPLORE_TAGS.map(t => `<button class="ex-chip${t === exploreFilter ? ' active' : ''}" type="button" data-tag="${esc(t)}">${esc(t)}</button>`).join('')}
      </div>
      <p class="ex-count" id="explore-count"></p>
      <div class="explore-grid" id="explore-grid"></div>
    `;
    renderExploreGrid();
  }

  function renderExploreGrid() {
    const grid = $('#explore-grid');
    if (!grid) return;
    const list = exploreList();
    const countEl = $('#explore-count');
    if (countEl) countEl.textContent = list.length ? `${fa(list.length)} نفر پیدا شد` : '';
    if (!list.length) {
      grid.innerHTML = `<div class="ex-empty">
          ${ART_HEARTS}
          <h4>کسی پیدا نشد</h4>
          <p>عبارت دیگه‌ای رو امتحان کن یا فیلتر رو بردار.</p>
          <button class="btn btn-ghost" type="button" data-explore-clear>نمایش همه</button>
        </div>`;
      return;
    }
    grid.innerHTML = list.map(p => {
      const passed = relationOf(p.id) === 'passed';
      return `
        <button class="like-card explore-card${passed ? ' is-passed' : ''}" type="button" data-explore-id="${p.id}" aria-label="دیدن پروفایل ${esc(p.name)}">
          <img src="${p.img}" alt="${esc(p.name)}" draggable="false" />
          <span class="lc-shade"></span>
          ${exploreStatusBadge(p)}
          <span class="lc-info">
            <b>${esc(p.name)}، ${fa(p.age)}${p.verified ? VERIFIED : ''}</b>
            <small>${p.isUser ? `${esc(p.city)} • ${esc(p.job)}` : `${p.dist} • ${esc(p.city)} • ${esc(p.job)}`}</small>
          </span>
        </button>`;
    }).join('');
  }

  function refreshExplore() {
    renderExploreGrid();
  }

  function openExploreProfile(id) {
    const p = profileById(id);
    if (!p) return;
    const rel = relationOf(id);
    let cta;
    if (rel === 'matched') {
      cta = `<button class="btn btn-primary ex-btn" type="button" data-explore-chat="${p.id}">${icon('chat', 17)} ارسال پیام</button>`;
    } else if (rel === 'liked') {
      cta = `<div class="ex-wait">${iconFill('heart', 15)} پسندیدی؛ منتظر جوابش باش</div>`;
    } else {
      const mutual = state.likes.includes(p.id);
      cta = `<button class="btn btn-primary ex-btn" type="button" data-explore-like="${p.id}">${iconFill('heart', 16)} ${mutual ? 'پسندش کن و مچ شو 💘' : 'پسندیدن'}</button>`;
    }
    $('#explore-sheet-body').innerHTML = `
      <div class="sheet-grip"></div>
      <div class="ex-photo">
        <img src="${p.img}" alt="${esc(p.name)}" />
        <div class="ex-photo-shade"></div>
        <button class="ex-close" type="button" data-close-sheet aria-label="بستن">${icon('x', 18)}</button>
        <div class="ex-photo-info">
          <h3>${esc(p.name)} <span>${fa(p.age)}</span> ${p.verified ? VERIFIED : ''}</h3>
          <p>${icon('pin', 13)} ${p.isUser ? `${esc(p.city)} • ${esc(p.job)}` : `${p.dist} ${esc('از تو')} • ${esc(p.city)} • ${esc(p.job)}`}</p>
        </div>
      </div>
      <div class="ex-body">
        <p class="ex-bio">${esc(p.bio)}</p>
        <div class="chips">${p.tags.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>
      </div>
      <div class="ex-actions">${cta}</div>
    `;
    openLayer($('#explore-sheet'));
  }

  function exploreLike(id) {
    if (busy) return;
    const p = profileById(id);
    if (!p) return;
    closeLayer($('#explore-sheet'));
    if (state.matches.includes(id)) { openChat(id); return; }
    if (state.swiped[id] === 'pass') delete state.swiped[id];
    if (state.swiped[id]) { toast('قبلاً پسندش کردی؛ منتظر جوابش باش 💌', 'info'); return; }
    resolveAction(id, 'like');
  }

  /* ---------------- posts view ---------------- */
  function postAgo(ts) {
    const diff = Math.max(0, Date.now() - ts);
    const m = Math.floor(diff / 60000);
    if (m < 1) return 'همین الان';
    if (m < 60) return `${fa(m)} دقیقه پیش`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${fa(h)} ساعت پیش`;
    const d = Math.floor(h / 24);
    if (d < 7) return `${fa(d)} روز پیش`;
    return fa(new Date(ts).toLocaleDateString('fa-IR'));
  }

  function feedItems() {
    const items = [];
    const likes = state.postLikes || [];
    DEMO_POSTS.forEach(d => {
      const p = profileById(d.authorId);
      if (!p) return;
      const key = 'd:' + d.id;
      items.push({
        key, id: d.id, source: 'demo', mine: false,
        name: p.name, img: p.img, verified: !!p.verified, city: p.city,
        body: d.body, image: '', ts: d.ts, liked: likes.includes(key), canDelete: false,
      });
    });
    if (Cloud.enabled && Cloud.myUid) {
      (Cloud.posts || []).forEach(row => {
        if (!row || row.id == null) return;
        const mine = row.user_id === Cloud.myUid;
        const key = 'c:' + row.id;
        const author = mine ? null : profileById(onlineIdOf(row.user_id));
        items.push({
          key, id: row.id, source: 'cloud', mine,
          name: mine ? state.user.name : (author ? author.name : 'عضو عشق ابدی'),
          img: mine ? state.user.img : (author ? author.img : 'assets/aria.png'),
          verified: mine ? !!state.blueTick : !!(author && author.verified),
          city: mine ? state.user.city : (author ? author.city : ''),
          body: row.body || '', image: row.image || '',
          ts: Date.parse(row.created_at) || Date.now(),
          liked: likes.includes(key), canDelete: mine,
        });
      });
    } else if (!Cloud.enabled) {
      const accounts = loadAccounts();
      loadLocalPosts().forEach(row => {
        if (!row || row.id == null) return;
        const mine = row.phone === currentPhone;
        const key = 'l:' + row.id;
        const acc = mine ? null : accounts.find(a => a.phone === row.phone);
        const u = acc ? accountToUser(acc) : null;
        items.push({
          key, id: row.id, source: 'local', mine,
          name: mine ? state.user.name : (u ? u.name : 'عضو عشق ابدی'),
          img: mine ? state.user.img : (u ? u.img : 'assets/aria.png'),
          verified: mine ? !!state.blueTick : !!(acc && acc.verified),
          city: mine ? state.user.city : (u ? u.city : ''),
          body: row.body || '', image: row.image || '',
          ts: Number(row.ts) || Date.now(),
          liked: likes.includes(key), canDelete: mine,
        });
      });
    }
    items.sort((a, b) => b.ts - a.ts);
    return items;
  }

  function renderPosts() {
    const view = $('#view-posts');
    if (!view) return;
    const items = feedItems();
    view.innerHTML = `
      <header class="view-head">
        <div>
          <h1 class="view-title">پست‌ها</h1>
          <p class="view-sub">لحظه‌هات رو با بقیه به اشتراک بذار</p>
        </div>
        <span class="count-pill">${icon('image', 14)} ${fa(items.length)} پست</span>
      </header>

      <div class="panel composer">
        <div class="composer-row">
          <img class="composer-ava" src="${esc(state.user.img)}" alt="${esc(state.user.name)}" />
          <textarea id="post-body" maxlength="500" rows="2" placeholder="چه خبر؟ یه لحظه‌ت رو بنویس...">${esc(postDraft)}</textarea>
        </div>
        <div class="composer-preview" id="post-preview"${postImage ? '' : ' hidden'}>${postImage ? `<img src="${esc(postImage)}" alt="پیش‌نمایش عکس" /><button type="button" class="post-img-remove" data-post-img-clear aria-label="حذف عکس">${icon('x', 14)}</button>` : ''}</div>
        <div class="composer-actions">
          <label class="mini-btn composer-img-btn">
            ${icon('image', 15)} عکس
            <input id="post-img-input" type="file" accept="image/*" hidden />
          </label>
          <button class="btn btn-primary composer-submit" id="post-submit" type="button">انتشار پست</button>
        </div>
      </div>

      <div class="posts-feed" id="posts-feed"></div>
    `;
    renderPostsFeed();
  }

  function renderPostsFeed() {
    const box = $('#posts-feed');
    if (!box) return;
    const items = feedItems();
    if (!items.length) {
      box.innerHTML = `<div class="empty-state">
          ${ART_HEARTS}
          <h3>هنوز پستی نیست</h3>
          <p>اولین نفری باش که یه لحظه‌ت رو به اشتراک می‌ذاره ✨</p>
        </div>`;
      return;
    }
    box.innerHTML = items.map(post => `
      <article class="post-card">
        <header class="post-head">
          <span class="post-ava"><img src="${esc(post.img)}" alt="${esc(post.name)}" draggable="false" /></span>
          <div class="post-meta">
            <b>${esc(post.name)}${post.verified ? VERIFIED : ''}</b>
            <small>${post.city ? `${esc(post.city)} • ` : ''}${postAgo(post.ts)}</small>
          </div>
          ${post.canDelete ? `<button class="post-del" type="button" data-post-del="${esc(String(post.id))}" aria-label="حذف پست">${icon('trash', 15)}</button>` : ''}
        </header>
        ${post.body ? `<p class="post-body">${esc(post.body)}</p>` : ''}
        ${post.image ? `<div class="post-photo"><img src="${esc(post.image)}" alt="عکس پست" draggable="false" /></div>` : ''}
        <footer class="post-foot">
          <button class="post-like${post.liked ? ' active' : ''}" type="button" data-post-like="${esc(post.key)}" aria-pressed="${post.liked ? 'true' : 'false'}">
            ${post.liked ? iconFill('heart', 15) : icon('heart', 15)} <span>${post.liked ? 'پسندیدی' : 'پسندیدن'}</span>
          </button>
        </footer>
      </article>`).join('');
  }

  function togglePostLike(key) {
    if (!key) return;
    if (!state.postLikes) state.postLikes = [];
    const i = state.postLikes.indexOf(key);
    if (i === -1) state.postLikes.push(key); else state.postLikes.splice(i, 1);
    saveState();
    renderPostsFeed();
  }

  async function publishPost() {
    if (postBusy) return;
    const body = postDraft.trim();
    if (!body && !postImage) {
      toast('یه متن یا عکس برای پستت بذار ✍️', 'info');
      const ta = $('#post-body');
      if (ta) ta.focus();
      return;
    }
    postBusy = true;
    const btn = $('#post-submit');
    if (btn) btn.disabled = true;
    if (Cloud.enabled && Cloud.myUid) {
      const res = await Cloud.createPost({ body, image: postImage || null });
      postBusy = false;
      if (btn) btn.disabled = false;
      if (!res.ok) { toast(res.error || 'انتشار پست ممکن نشد', 'info'); return; }
      postDraft = ''; postImage = '';
      renderPosts();
      toast('پستت منتشر شد ✨', 'ok');
      return;
    }
    const list = loadLocalPosts();
    list.unshift({
      id: 'l' + Date.now() + Math.floor(Math.random() * 1000),
      phone: currentPhone,
      body,
      image: postImage || null,
      ts: Date.now(),
    });
    saveLocalPosts(list);
    postBusy = false;
    if (btn) btn.disabled = false;
    postDraft = ''; postImage = '';
    renderPosts();
    toast('پستت منتشر شد ✨', 'ok');
  }

  function askDeletePost(id) {
    openConfirm({
      title: 'حذف پست؟',
      text: 'این پست برای همیشه پاک می‌شه.',
      okLabel: 'حذف',
      onOk: async () => {
        if (Cloud.enabled && Cloud.myUid) {
          const res = await Cloud.deletePost(id);
          if (!res.ok) { toast(res.error || 'حذف پست ممکن نشد', 'info'); return; }
          renderPosts();
        } else {
          saveLocalPosts(loadLocalPosts().filter(p => String(p.id) !== String(id)));
          renderPosts();
        }
        toast('پستت حذف شد', 'info');
      },
    });
  }

  function pickPostImage(file) {
    if (!file) return;
    if (!/^image\//.test(file.type || '')) { toast('فقط فایل عکس قابل انتخاب است 📷', 'info'); return; }
    if (file.size > 12 * 1024 * 1024) { toast('حجم عکس زیاده؛ یه عکس کوچیک‌تر انتخاب کن 📷', 'info'); return; }
    const showPreview = () => {
      const prev = $('#post-preview');
      if (!prev) return;
      prev.hidden = false;
      prev.innerHTML = `<img src="${esc(postImage)}" alt="پیش‌نمایش عکس" /><button type="button" class="post-img-remove" data-post-img-clear aria-label="حذف عکس">${icon('x', 14)}</button>`;
    };
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const MAX = 900;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > h && w > MAX) { h = Math.round(h * MAX / w); w = MAX; }
        else if (h >= w && h > MAX) { w = Math.round(w * MAX / h); h = MAX; }
        try {
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          postImage = canvas.toDataURL('image/jpeg', 0.72);
        } catch {
          postImage = String(reader.result);
        }
        showPreview();
        toast('عکس به پست اضافه شد 📷', 'ok');
      };
      img.onerror = () => toast('خواندن عکس ممکن نشد 😕', 'info');
      img.src = String(reader.result);
    };
    reader.onerror = () => toast('خواندن عکس ممکن نشد 😕', 'info');
    reader.readAsDataURL(file);
  }

  /* ---------------- store view ---------------- */
  const STORE_PRICE_TICK = 500;
  const STORE_PRICE_BOOST = 200;
  const STORE_GIFT = 100;
  const STORE_CHARGE = 500;

  const dayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  };
  const boostActive = () => (state.boostUntil || 0) > Date.now();
  const boostLeftText = () => {
    const ms = (state.boostUntil || 0) - Date.now();
    if (ms <= 0) return '';
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    return h > 0 ? `${fa(h)} ساعت و ${fa(m)} دقیقه` : `${fa(m)} دقیقه`;
  };

  function renderStore() {
    const haveTick = !!state.blueTick;
    const boostOn = boostActive();
    const giftReady = state.lastGift !== dayKey();
    $('#view-store').innerHTML = `
      <header class="view-head">
        <div>
          <h1 class="view-title">فروشگاه</h1>
          <p class="view-sub">ویژه‌های عشق ابدی</p>
        </div>
      </header>

      <div class="store-wallet">
        <div class="store-balance">
          <span class="store-coin">${icon('coin', 22)}</span>
          <div>
            <small>کیف سکهٔ تو</small>
            <b>${fa(state.coins || 0)} سکه</b>
          </div>
        </div>
        <button class="store-charge" type="button" data-buy="charge">${icon('gift', 14)} شارژ نمایشی</button>
      </div>

      <div class="store-list">
        <article class="store-item${haveTick ? ' owned' : ''}">
          <div class="store-ic tick">${VERIFIED}</div>
          <div class="store-info">
            <b>تیک آبی</b>
            <small>نشان تأیید کنار اسمت توی پروفایل، کارت‌ها و گفتگوها</small>
            <span class="store-price">${haveTick ? 'فعال شده ✓' : `${fa(STORE_PRICE_TICK)} سکه`}</span>
          </div>
          <button class="store-buy" type="button" data-buy="tick"${haveTick ? ' disabled' : ''}>${haveTick ? 'دارید' : 'خرید'}</button>
        </article>

        <article class="store-item${boostOn ? ' owned' : ''}">
          <div class="store-ic boost">${iconFill('star', 22)}</div>
          <div class="store-info">
            <b>بوست ۲۴ ساعته</b>
            <small>کارتت بیشتر دیده می‌شه و سریع‌تر مچ می‌شی</small>
            <span class="store-price">${boostOn ? `تا ${boostLeftText()} دیگر` : `${fa(STORE_PRICE_BOOST)} سکه`}</span>
          </div>
          <button class="store-buy" type="button" data-buy="boost">${boostOn ? 'تمدید' : 'خرید'}</button>
        </article>

        <article class="store-item${giftReady ? '' : ' owned'}">
          <div class="store-ic gift">${icon('gift', 22)}</div>
          <div class="store-info">
            <b>هدیهٔ روزانه</b>
            <small>هر روز یه هدیهٔ کوچک بگیر و کیف سکه‌ت رو پر کن</small>
            <span class="store-price">${giftReady ? `رایگان • +${fa(STORE_GIFT)} سکه` : 'امروز دریافت شد'}</span>
          </div>
          <button class="store-buy" type="button" data-buy="gift"${giftReady ? '' : ' disabled'}>${giftReady ? 'دریافت' : 'فردا'}</button>
        </article>
      </div>

      <p class="store-note">🔒 خریدها نمایشی‌اند؛ هیچ پرداخت واقعی انجام نمی‌شه.</p>
    `;
  }

  function buyStoreItem(key) {
    if (!currentPhone) return;
    if (key === 'charge') {
      state.coins = (state.coins || 0) + STORE_CHARGE;
      saveState();
      renderStore();
      toast(`${fa(STORE_CHARGE)} سکه به کیف اضافه شد 🪙`, 'ok');
      return;
    }
    if (key === 'gift') {
      if (state.lastGift === dayKey()) {
        toast('هدیهٔ امروز رو گرفتی؛ فردا دوباره بیا 🎁', 'info');
        return;
      }
      state.lastGift = dayKey();
      state.coins = (state.coins || 0) + STORE_GIFT;
      saveState();
      renderStore();
      toast(`هدیهٔ امروز: +${fa(STORE_GIFT)} سکه 🎁`, 'ok');
      return;
    }
    if (key === 'tick') {
      if (state.blueTick) {
        toast('تیک آبی‌ت از قبل فعاله ✅', 'info');
        return;
      }
      if ((state.coins || 0) < STORE_PRICE_TICK) {
        toast('سکه کافی نداری؛ اول کیف رو شارژ کن 🪙', 'info');
        return;
      }
      state.coins -= STORE_PRICE_TICK;
      state.blueTick = true;
      const list = loadAccounts();
      const acc = list.find(a => a.phone === currentPhone);
      if (acc) {
        acc.verified = true;
        saveAccounts(list);
      }
      refreshProfiles();
      saveState();
      if (Cloud.enabled && Cloud.myUid) Cloud.updateProfile({ verified: true }).catch(() => {});
      renderStore();
      renderProfile();
      renderChats();
      toast('تیک آبی فعال شد؛ از حالا تأییدشده‌ای ✅', 'ok');
      return;
    }
    if (key === 'boost') {
      if ((state.coins || 0) < STORE_PRICE_BOOST) {
        toast('سکه کافی نداری؛ اول کیف رو شارژ کن 🪙', 'info');
        return;
      }
      state.coins -= STORE_PRICE_BOOST;
      state.boostUntil = Date.now() + 24 * 3600 * 1000;
      saveState();
      renderStore();
      toast('بوست ۲۴ ساعته فعال شد؛ کارتت بیشتر دیده می‌شه 🚀', 'ok');
    }
  }

  /* ---------------- chats view ---------------- */
  const lastTs = msgs => msgs && msgs.length ? msgs[msgs.length - 1].ts : 0;

  function formatTime(ts) {
    const d = new Date(ts);
    const now = new Date();
    const hh = fa(String(d.getHours()).padStart(2, '0'));
    const mm = fa(String(d.getMinutes()).padStart(2, '0'));
    if (d.toDateString() === now.toDateString()) return `${hh}:${mm}`;
    const yest = new Date(now);
    yest.setDate(now.getDate() - 1);
    if (d.toDateString() === yest.toDateString()) return 'دیروز';
    return fa(`${d.getMonth() + 1}/${d.getDate()}`);
  }

  const pairKey = (a, b) => [a, b].sort().join('|');

  function getPair(phoneA, phoneB) {
    const pairs = loadPairs();
    const k = pairKey(phoneA, phoneB);
    if (!pairs[k]) pairs[k] = { msgs: [], read: {} };
    return { pairs, k, pair: pairs[k] };
  }

  function realMsgs(phone) {
    return getPair(currentPhone, phone).pair.msgs;
  }

  function realUnread(phone) {
    const { pair } = getPair(currentPhone, phone);
    const readTs = pair.read[currentPhone] || 0;
    return pair.msgs.filter(m => m.from !== currentPhone && m.ts > readTs).length;
  }

  function sendRealMessage(phone, payload) {
    const { pairs, k, pair } = getPair(currentPhone, phone);
    pair.msgs.push({ from: currentPhone, ...payload, ts: Date.now() });
    pairs[k] = pair;
    savePairs(pairs);
  }

  function markRealRead(phone) {
    const { pairs, k, pair } = getPair(currentPhone, phone);
    pair.read[currentPhone] = Date.now();
    pairs[k] = pair;
    savePairs(pairs);
  }

  function onlineMsgs(uid) {
    return (Cloud.threads[uid] || []).slice();
  }

  function onlineUnread(uid) {
    const readTs = (state.onlineRead && state.onlineRead[uid]) || 0;
    return (Cloud.threads[uid] || []).filter(m => m.from === 'them' && m.ts > readTs).length;
  }

  function markOnlineRead(uid) {
    if (!uid) return;
    if (!state.onlineRead) state.onlineRead = {};
    const list = Cloud.threads[uid] || [];
    const latest = list.length ? list[list.length - 1].ts : 0;
    state.onlineRead[uid] = Math.max(Date.now(), latest);
    saveState();
  }

  async function sendOnlineMessage(uid, payload) {
    try {
      await Cloud.sendMessage(uid, payload);
    } catch {
      toast('پیام ارسال نشد؛ اتصالت رو چک کن 😕', 'info');
    }
    if (chatWith === onlineIdOf(uid)) renderMessages();
    renderChats();
    updateBadges();
  }

  function chatMsgs(id) {
    const uid = onlineUidOf(id);
    if (uid) return onlineMsgs(uid);
    const phone = userPhoneOf(id);
    if (phone) {
      return realMsgs(phone).map(m => ({ ...m, from: m.from === currentPhone ? 'me' : 'them' }));
    }
    return state.chats[id] || [];
  }

  const realChatIds = () => state.matches.filter(id => (userPhoneOf(id) || onlineUidOf(id)) && profileById(id));

  function renderChats() {
    const rows = [];
    Object.keys(state.chats).forEach(id => {
      if (userPhoneOf(id) || onlineUidOf(id) || !profileById(id)) return;
      const msgs = state.chats[id] || [];
      if (!msgs.length) return;
      rows.push({ id, last: msgs[msgs.length - 1], unread: state.unread[id] || 0, ts: lastTs(msgs) });
    });
    realChatIds().forEach(id => {
      const uid = onlineUidOf(id);
      if (uid) {
        const msgs = Cloud.threads[uid] || [];
        const last = msgs.length ? msgs[msgs.length - 1] : null;
        rows.push({
          id,
          last,
          unread: onlineUnread(uid),
          ts: last ? last.ts : ((state.matchAt && state.matchAt[id]) || 0),
        });
        return;
      }
      const phone = userPhoneOf(id);
      const msgs = realMsgs(phone);
      const lastRaw = msgs.length ? msgs[msgs.length - 1] : null;
      const matchTs = (state.matchAt && state.matchAt[id]) || 0;
      rows.push({
        id,
        last: lastRaw ? { from: lastRaw.from === currentPhone ? 'me' : 'them', text: lastRaw.text, type: lastRaw.type, ts: lastRaw.ts } : null,
        unread: realUnread(phone),
        ts: lastRaw ? lastRaw.ts : matchTs,
      });
    });
    rows.sort((a, b) => b.ts - a.ts);
    const ids = rows.map(r => r.id);
    let html = `
      <header class="view-head">
        <div>
          <h1 class="view-title">پیام‌ها</h1>
          <p class="view-sub">${ids.length ? 'گفتگوهات با مچ‌هات' : 'قصه‌ت از اینجا شروع می‌شه'}</p>
        </div>
      </header>`;

    if (!ids.length) {
      html += `<div class="empty-state">
          ${ART_CHAT}
          <h3>هنوز گفتگویی نداری</h3>
          <p>کارت‌ها رو پسند کن تا اولین مچت شکل بگیره و قصه‌تون شروع بشه.</p>
          <button class="btn btn-primary" type="button" data-go-discover>شروع کاوش</button>
        </div>`;
    } else {
      html += `<div class="chat-list">` + rows.map(row => {
        const p = profileById(row.id);
        const unread = row.unread;
        const preview = row.last ? (row.last.from === 'me' ? 'شما: ' : '') + (row.last.type === 'voice' ? '🎤 پیام صوتی' : row.last.text) : 'برای شروع گفتگو سلام کن 👋';
        const time = row.last ? formatTime(row.last.ts) : '';
        return `
          <button class="chat-row" type="button" data-chat-id="${row.id}">
            <span class="chat-row-ava">
              <img src="${p.img}" alt="${esc(p.name)}" draggable="false" />
              <i class="online-dot"></i>
            </span>
            <span class="chat-row-body">
              <span class="chat-row-top"><b>${esc(p.name)}${p.verified ? VERIFIED : ''}</b><time>${time}</time></span>
              <span class="chat-row-bottom">
                <span class="chat-preview${unread ? ' is-unread' : ''}">${esc(preview)}</span>
                ${unread ? `<i class="unread-badge">${fa(unread)}</i>` : ''}
              </span>
            </span>
          </button>`;
      }).join('') + `</div>`;
    }
    $('#view-chats').innerHTML = html;
  }

  /* ---------------- chat overlay ---------------- */
  function openChat(id) {
    const p = profileById(id);
    if (!p) return;
    if (rec) finishRecording(true);
    const uid = onlineUidOf(id);
    const phone = userPhoneOf(id);
    if (uid) {
      if (!Cloud.enabled || !Cloud.myUid || !state.matches.includes(id)) return;
      markOnlineRead(uid);
    } else if (phone) {
      if (!currentPhone || !state.matches.includes(id)) return;
      markRealRead(phone);
    } else if (!state.chats[id] || !state.chats[id].length) {
      return;
    }
    chatWith = id;
    typingPending = 0;
    if (!uid && !phone) {
      state.unread[id] = 0;
      saveState();
    }
    $('#chat-name').innerHTML = esc(p.name) + (p.verified ? VERIFIED : '');
    const ava = $('#chat-ava');
    ava.src = p.img;
    ava.alt = p.name;
    $('#chat-input').value = '';
    renderMessages();
    updateBadges();
    renderChats();
    const view = $('#chat-view');
    view.classList.add('open');
    view.setAttribute('aria-hidden', 'false');
    if (window.matchMedia('(min-width: 721px)').matches) {
      setTimeout(() => $('#chat-input').focus(), 340);
    }
    if (uid) {
      Cloud.loadThread(uid).then(() => {
        if (chatWith !== id) return;
        markOnlineRead(uid);
        renderMessages();
        renderChats();
        updateBadges();
      }).catch(() => {});
    }
  }

  function closeChat() {
    if (rec) finishRecording(true);
    endCall(true);
    $$('#chat-messages audio').forEach(a => a.pause());
    const view = $('#chat-view');
    view.classList.remove('open');
    view.setAttribute('aria-hidden', 'true');
    chatWith = null;
    typingPending = 0;
    renderChats(); renderLikes(); updateBadges();
    flushCloudMatches();
  }

  function renderMessages() {
    if (!chatWith) return;
    const msgs = chatMsgs(chatWith);
    const box = $('#chat-messages');
    box.innerHTML = `<div class="day-chip">امروز</div>` +
      msgs.map(m => m.type === 'voice' ? voiceBubbleHTML(m) : `<div class="msg ${m.from === 'me' ? 'me' : 'them'}">${esc(m.text)}</div>`).join('') +
      `<div class="msg them typing" id="typing-bubble"${typingPending ? '' : ' hidden'}><span class="typing-dots"><i></i><i></i><i></i></span></div>`;
    scrollChatBottom();
  }

  function scrollChatBottom() {
    const box = $('#chat-messages');
    box.scrollTop = box.scrollHeight;
  }

  function setTyping(on) {
    typingPending = Math.max(0, typingPending + (on ? 1 : -1));
    const bubble = $('#typing-bubble');
    if (!bubble) return;
    bubble.hidden = typingPending === 0;
    if (typingPending > 0) scrollChatBottom();
  }

  function pickReply(p, userText) {
    const name = state.user.name;
    const t = userText.trim();
    if (/سلام|درود|hi|hello/i.test(t)) return `سلام ${name} عزیز! خوش اومدی به گفتگو 😊`;
    if (/اسمت|اسم تو|اسم من/.test(t)) return `اسم من ${p.name}ه؛ از آشنایی با تو خوشحالم!`;
    if (/کافه|قهوه|چای/.test(t)) return 'قهوهٔ تلخ توی یه کافهٔ دنج... بهترین ترکیبه ☕😍 تو کدوم رو ترجیح میدی؟';
    if (/سفر|کوه|دریا|شمال|جنگل/.test(t)) return 'عاشق سفرم! یه مقصد قشنگ برای آخر هفته پیشنهاد بده، قول می‌دم چتر یادم نره 😄';
    if (/فیلم|سینما|سریال/.test(t)) return 'فیلم‌باز حرفه‌ایم! یه فیلم خوب معرفی کن، این آخر هفته ببینم 🎬';
    if (/موسیقی|آهنگ|گیتار/.test(t)) return 'موسیقی زبان مشترک ماست 🎶 یه آهنگ بگو، می‌ذارم تو لیست شبانه‌م';
    if (/غذا|آشپزی|پیتزا|قرمه/.test(t)) return 'دست‌پخت من عالیه، ولی اول باید بذاری مهمونت کنم 😋';
    if (/دوست دارم|دوستت دارم|عاشق/.test(t)) return 'واای... راستش منم از گفتگو با تو حس خوبی دارم 😊💗';
    if (/[?؟]/.test(t)) return rand([
      'سؤال خوبی بود! جوابش یه گفتگوی طولانی می‌خواد، ولی کوتاه بگم: آره 😄',
      'راستش هنوز مطمئن نیستم؛ نظر تو چیه؟',
      'چه سؤال جالبی! تو خودت چی فکر می‌کنی؟',
    ]);
    return rand([
      `چه حرف قشنگی ${name} جان 😊`,
      'راستش دارم لبخند می‌زنم...',
      'اینو خیلی دوست داشتم! بیشتر برام بگو',
      'به نظرم آدم باحالی میای 😄',
      'منم دقیقاً همین حس رو دارم',
      'یه سؤال: غروب یا طلوع؟ 🌅',
      'کاشکی الان یه پیاده‌روی دونفره می‌رفتیم',
      `فکر کنم باید یه کافه‌گردی بذاریم ${name} 😉`,
      'چه جالب! منم عاشق همینم ✨',
      'داری روزمو می‌سازی، ادامه بده 😊',
    ]);
  }

  function scheduleReply(id, userText) {
    const owner = currentPhone;
    setTimeout(() => {
      const isOpen = () => owner === currentPhone && chatWith === id && $('#chat-view').classList.contains('open');
      if (isOpen()) setTyping(true);
      setTimeout(() => {
        if (owner !== currentPhone || !state.chats[id]) return;
        const open = isOpen();
        if (open) setTyping(false);
        const p = profileById(id);
        state.chats[id].push({ from: 'them', text: pickReply(p, userText), ts: Date.now() });
        saveState();
        if (open) {
          renderMessages();
        } else {
          state.unread[id] = (state.unread[id] || 0) + 1;
          saveState();
          updateBadges(); renderChats(); renderLikes();
          if (state.notif !== false) toast(`پیام جدید از ${p.name} 💬`, 'like');
        }
      }, 1100 + Math.random() * 900);
    }, 420 + Math.random() * 300);
  }

  /* ---------------- voice messages ---------------- */
  const fmtDur = sec => {
    const s = Math.max(0, Math.round(sec || 0));
    return `${fa(Math.floor(s / 60))}:${fa(String(s % 60).padStart(2, '0'))}`;
  };
  const PLAY_ICON = iconFill('play', 13);
  const PAUSE_ICON = iconFill('pause', 13);
  const VOICE_MAX = 30;
  let rec = null;

  function voiceBubbleHTML(m) {
    const bars = '<i></i>'.repeat(13);
    return `<div class="msg ${m.from === 'me' ? 'me' : 'them'} voice-msg">
        <button class="voice-play" type="button" data-voice-play aria-label="پخش پیام صوتی">${PLAY_ICON}</button>
        <span class="voice-bars" aria-hidden="true">${bars}</span>
        <span class="voice-dur" dir="ltr">${fmtDur(m.dur)}</span>
        <audio preload="metadata" src="${esc(m.audio)}"></audio>
      </div>`;
  }

  function stopStream(stream) {
    try { stream.getTracks().forEach(t => t.stop()); } catch { /* ignore */ }
  }

  function setRecUI(on) {
    const bar = $('#rec-bar');
    const form = $('#chat-form');
    if (bar) bar.hidden = !on;
    if (form) form.hidden = on;
    if (on) {
      const t = $('#rec-time');
      if (t) t.textContent = fmtDur(0);
    }
  }

  function startRecording() {
    if (rec || !chatWith) return;
    const targetId = chatWith;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      toast('ضبط صدا در این مرورگر پشتیبانی نمی‌شه 😕', 'info');
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      if (chatWith !== targetId || rec) { stopStream(stream); return; }
      let recorder;
      try {
        recorder = new MediaRecorder(stream);
      } catch {
        stopStream(stream);
        toast('ضبط صدا در این مرورگر پشتیبانی نمی‌شه 😕', 'info');
        return;
      }
      const chunks = [];
      const session = { stream, recorder, chunks, t0: Date.now(), timer: 0, cancelled: false };
      rec = session;
      recorder.ondataavailable = ev => { if (ev.data && ev.data.size) chunks.push(ev.data); };
      recorder.onstop = () => {
        clearInterval(session.timer);
        stopStream(stream);
        if (rec === session) rec = null;
        setRecUI(false);
        if (session.cancelled) return;
        const secs = Math.round((Date.now() - session.t0) / 1000);
        const mime = (recorder.mimeType || 'audio/webm').split(';')[0];
        const blob = new Blob(chunks, { type: mime });
        if (secs < 1 || !blob.size) {
          toast('پیام صوتی خیلی کوتاه بود؛ دوباره امتحان کن 🎤', 'info');
          return;
        }
        const reader = new FileReader();
        reader.onload = () => { if (chatWith === targetId) sendVoiceMessage(String(reader.result), Math.max(1, secs)); };
        reader.onerror = () => toast('ذخیرهٔ پیام صوتی ممکن نشد 😕', 'info');
        reader.readAsDataURL(blob);
      };
      recorder.start();
      setRecUI(true);
      session.timer = setInterval(() => {
        const secs = Math.floor((Date.now() - session.t0) / 1000);
        const el = $('#rec-time');
        if (el) el.textContent = fmtDur(secs);
        if (secs >= VOICE_MAX) finishRecording(false);
      }, 200);
    }).catch(() => {
      toast('دسترسی به میکروفون ممکن نشد؛ اجازهٔ میکروفون رو فعال کن 🎙️', 'info');
    });
  }

  function finishRecording(cancel = false) {
    if (!rec) return;
    const session = rec;
    session.cancelled = !!cancel;
    try {
      if (session.recorder.state !== 'inactive') session.recorder.stop();
    } catch {
      clearInterval(session.timer);
      stopStream(session.stream);
      rec = null;
      setRecUI(false);
    }
  }

  function sendVoiceMessage(audio, dur) {
    if (!chatWith) return;
    const id = chatWith;
    const p = profileById(id);
    if (p && p.online) {
      sendOnlineMessage(p.uid, { type: 'voice', audio, dur });
      return;
    }
    if (p && p.isUser) {
      sendRealMessage(p.phone, { type: 'voice', audio, dur });
      renderMessages();
      renderChats();
      return;
    }
    if (!state.chats[id]) return;
    state.chats[id].push({ from: 'me', type: 'voice', audio, dur, ts: Date.now() });
    saveState();
    renderMessages();
    renderChats();
    scheduleReply(id, '');
  }

  /* ---------------- voice call ---------------- */
  let callActive = false;
  let callMuted = false;
  let callTimer = 0;
  let callConnectTimer = 0;
  let callStartedAt = 0;

  function startCall() {
    if (callActive || !chatWith) return;
    const p = profileById(chatWith);
    if (!p) return;
    if (rec) finishRecording(true);
    callActive = true;
    callMuted = false;
    $$('#chat-messages audio').forEach(a => a.pause());
    const view = $('#call-view');
    const img = $('#call-img');
    img.src = p.img;
    img.alt = p.name;
    $('#call-name').textContent = p.name;
    $('#call-state').textContent = 'در حال زنگ زدن...';
    $('#call-timer').textContent = fmtDur(0);
    const mute = $('#call-mute');
    mute.classList.remove('muted');
    mute.setAttribute('aria-pressed', 'false');
    mute.setAttribute('aria-label', 'بی‌صدا کردن میکروفون');
    mute.innerHTML = icon('mic', 22);
    $('#call-waves').classList.remove('on');
    view.classList.remove('connected');
    view.classList.add('open');
    view.setAttribute('aria-hidden', 'false');
    callConnectTimer = setTimeout(() => {
      if (!callActive) return;
      view.classList.add('connected');
      $('#call-state').textContent = 'در حال گفتگوی صوتی...';
      $('#call-waves').classList.add('on');
      callStartedAt = Date.now();
      callTimer = setInterval(() => {
        const el = $('#call-timer');
        if (el) el.textContent = fmtDur(Math.floor((Date.now() - callStartedAt) / 1000));
      }, 500);
    }, 1800);
  }

  function endCall(silent) {
    if (!callActive) return;
    callActive = false;
    clearTimeout(callConnectTimer);
    clearInterval(callTimer);
    const dur = callStartedAt ? Math.floor((Date.now() - callStartedAt) / 1000) : 0;
    callStartedAt = 0;
    const view = $('#call-view');
    view.classList.remove('open', 'connected');
    view.setAttribute('aria-hidden', 'true');
    if (!silent) {
      if (dur > 0) toast(`تماس صوتی پایان یافت • ${fmtDur(dur)} گفتگو 📞`, 'info');
      else toast('تماس صوتی پایان یافت 📞', 'info');
    }
  }

  /* ---------------- profile view ---------------- */
  function renderProfile() {
    const u = state.user;
    const likesCount = state.likes.length;
    const matchesCount = state.matches.length;
    const acc = currentPhone ? findAccount(currentPhone) : null;
    $('#view-profile').innerHTML = `
      <header class="view-head">
        <div>
          <h1 class="view-title">پروفایل من</h1>
          <p class="view-sub">بقیه این‌طوری می‌بیننت</p>
        </div>
        <button class="mini-btn" data-action="edit" type="button">${icon('edit', 14)} ویرایش</button>
      </header>

      <div class="profile-hero">
        <div class="avatar-xl"><img src="${esc(u.img)}" alt="${esc(u.name)}" /></div>
        <h2 class="profile-name">${esc(u.name)}، ${fa(u.age)}${(state.blueTick || (acc && acc.verified)) ? VERIFIED : ''}</h2>
        <p class="profile-city">${icon('pin', 14)} ${esc(u.city)} • عضو عشق ابدی</p>
      </div>

      <div class="stats">
        <div class="stat"><b>${fa(likesCount)}</b><span>پسند دریافتی</span></div>
        <div class="stat"><b>${fa(matchesCount)}</b><span>مچ</span></div>
        <div class="stat"><b>${fa(state.streak)}</b><span>روز عشق 🔥</span></div>
      </div>

      <div class="panel">
        <div class="set-row">
          <div class="set-info">
            <span class="set-ic">${icon('game', 18)}</span>
            <div><b>بازی‌های عشق ابدی</b><small>منچ و مافیا — یه دور بازی کن و سکه جایزه بگیر!</small></div>
          </div>
          <button class="mini-btn" data-action="games" type="button">بازی</button>
        </div>
      </div>

      <div class="panel">
        <div class="set-row">
          <div class="set-info">
            <span class="set-ic">${icon('bag', 18)}</span>
            <div><b>فروشگاه عشق ابدی</b><small>تیک آبی، بوست و هدیهٔ روزانه</small></div>
          </div>
          <button class="mini-btn" data-action="store" type="button">ورود</button>
        </div>
      </div>

      ${acc ? `
      <div class="panel">
        <h3 class="panel-title">حساب کاربری</h3>
        <div class="set-row">
          <div class="set-info">
            <span class="set-ic">${icon('phone', 18)}</span>
            <div><b>${esc(acc.name)}</b><small dir="ltr">${esc(acc.phone)}</small></div>
          </div>
          <button class="mini-btn" data-action="logout" type="button">${icon('logout', 13)} خروج</button>
        </div>
      </div>` : ''}

      <div class="panel">
        <div class="panel-head">
          <h3>دربارهٔ من</h3>
          <button class="mini-btn" data-action="edit" type="button" aria-label="ویرایش دربارهٔ من">${icon('edit', 13)}</button>
        </div>
        <p class="profile-bio">${esc(u.bio)}</p>
        <div class="chips">${u.tags.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>
      </div>

      <div class="panel">
        <h3 class="panel-title">تنظیمات</h3>
        <div class="set-row">
          <div class="set-info">
            <span class="set-ic">${icon('bell', 18)}</span>
            <div><b>اعلان پیام‌ها</b><small>وقتی پیام جدیدی اومد خبرم کن</small></div>
          </div>
          <label class="switch">
            <input type="checkbox" id="set-notif" ${state.notif ? 'checked' : ''} aria-label="اعلان پیام‌ها" />
            <span class="slider"></span>
          </label>
        </div>
        <div class="set-row">
          <div class="set-info">
            <span class="set-ic">${icon('shield', 18)}</span>
            <div><b>دوستیابی امن</b><small>گفتگوها و اطلاعاتت پیش خودت می‌مونه</small></div>
          </div>
          <button class="mini-btn" data-action="safe" type="button">اطلاعات بیشتر</button>
        </div>
        ${isStandalone() ? '' : `
        <div class="set-row">
          <div class="set-info">
            <span class="set-ic">${icon('download', 18)}</span>
            <div><b>نصب روی گوشی</b><small>عشق ابدی رو مثل یک اپ واقعی و حتی آفلاین باز کن</small></div>
          </div>
          <button class="mini-btn" data-action="install" type="button">نصب</button>
        </div>`}
      </div>

      <div class="panel danger-panel">
        <button class="btn btn-danger" data-action="reset" type="button">${icon('trash', 16)} پاک کردن داده‌ها و شروع دوباره</button>
        <p class="danger-note">همهٔ مچ‌ها، گفتگوها و تغییرات پروفایل پاک می‌شه.</p>
      </div>
    `;
  }

  function openEdit() {
    const u = state.user;
    $('#edit-name').value = u.name;
    $('#edit-age').value = u.age;
    $('#edit-city').value = u.city;
    $('#edit-bio').value = u.bio;
    openLayer($('#edit-sheet'));
    setTimeout(() => $('#edit-name').focus(), 260);
  }

  function resetAll() {
    const acc = currentPhone ? findAccount(currentPhone) : null;
    state = freshState(true);
    if (acc) state.user = accountToUser(acc);
    state.blueTick = !!(acc && acc.verified);
    saveState();
    chatWith = null;
    typingPending = 0;
    busy = false;
    drag = null;
    $('#chat-view').classList.remove('open');
    $('#chat-view').setAttribute('aria-hidden', 'true');
    $('#chat-messages').innerHTML = '';
    closeLayer($('#explore-sheet'));
    exploreQuery = '';
    exploreFilter = 'همه';
    renderAll();
    renderExplore();
    switchTab('discover');
    toast('همه‌چیز از نو شروع شد 💞', 'ok');
  }

  function openConfirm({ title, text, okLabel, onOk }) {
    $('#confirm-title').textContent = title;
    $('#confirm-text').textContent = text;
    $('#confirm-ok').textContent = okLabel;
    confirmCb = onOk;
    openLayer($('#confirm-modal'));
  }

  /* ---------------- auth ---------------- */
  const AUTH_AVATARS = ['assets/aria.png', 'assets/sara.png', 'assets/amir.png', 'assets/negar.png', 'assets/parsa.png', 'assets/leila.png'];
  const AUTH_TAGS = ['سفر', 'موسیقی', 'کافه‌گردی', 'آشپزی', 'طبیعت', 'کتاب', 'عکاسی', 'سینما'];

  const toEnDigits = s => String(s)
    .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

  function normalizePhone(v) {
    let s = toEnDigits(String(v).trim()).replace(/[^\d+]/g, '');
    s = s.replace(/^\+?98/, '0');
    if (/^9\d{9}$/.test(s)) s = '0' + s;
    return s;
  }
  const isValidPhone = s => /^09\d{9}$/.test(s);

  function buildAuthOptions() {
    $('#reg-avatars').innerHTML = AUTH_AVATARS.map((a, i) =>
      `<button class="ava-opt${i === 0 ? ' active' : ''}" type="button" data-ava="${a}" aria-label="عکس پروفایل ${fa(i + 1)}"><img src="${a}" alt="" /></button>`).join('');
    $('#reg-tags').innerHTML = AUTH_TAGS.map(t =>
      `<button class="rtag" type="button" data-rtag="${esc(t)}">${esc(t)}</button>`).join('');
  }

  function setAuthMode(mode) {
    const m = mode === 'register' ? 'register' : 'login';
    $$('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.auth === m));
    $('#auth-login').hidden = m !== 'login';
    $('#auth-register').hidden = m !== 'register';
  }

  function openAuth(mode) {
    setAuthMode(mode || 'login');
    openLayer($('#auth'));
  }

  function resetRuntime() {
    if (rec) finishRecording(true);
    endCall(true);
    chatWith = null;
    typingPending = 0;
    busy = false;
    drag = null;
    exploreQuery = '';
    exploreFilter = 'همه';
    postDraft = '';
    postImage = '';
    const cv = $('#chat-view');
    cv.classList.remove('open');
    cv.setAttribute('aria-hidden', 'true');
    $('#chat-messages').innerHTML = '';
    closeLayer($('#explore-sheet'));
    closeLayer($('#edit-sheet'));
    closeLayer($('#match-modal'));
    closeLayer($('#confirm-modal'));
    closeGamesRuntime();
    $('#welcome').classList.remove('open');
  }

  function enterCloudAccount(row, phone, opts = {}) {
    enterAccount(cloudToAccount(row, phone), opts);
  }

  function enterAccount(acc, opts = {}) {
    currentPhone = acc.phone;
    try { localStorage.setItem(SESSION_KEY, acc.phone); } catch { /* ignore */ }
    if (acc.cloud) ensureLocalAccount(acc);
    refreshProfiles();
    let st = readState(acc.phone);
    if (!st) {
      st = freshState(false);
      st.user = accountToUser(acc);
      writeState(acc.phone, st);
    }
    if (acc.cloud) st.user = { ...st.user, ...accountToUser(acc) };
    if (acc.verified) st.blueTick = true;
    state = st;
    resetRuntime();
    closeLayer($('#auth'));
    $('#auth-login').reset();
    $('#auth-register').reset();
    regTags.clear();
    regAvatar = AUTH_AVATARS[0];
    $$('.rtag').forEach(b => b.classList.remove('active'));
    $$('.ava-opt').forEach(b => b.classList.toggle('active', b.dataset.ava === regAvatar));
    renderAll();
    switchTab('discover');
    renderExplore();
    if (!state.seenWelcome) $('#welcome').classList.add('open');
    if (!opts.silent) {
      toast(opts.isNew ? `خوش اومدی ${acc.name} جان 💞` : `${acc.name} خوش برگشتی 💞`, 'ok');
    }
    if (Cloud.enabled && acc.cloud && Cloud.myUid) startCloud();
  }

  function logout() {
    saveState();
    currentPhone = null;
    try { localStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
    if (Cloud.enabled) { try { Cloud.signOut(); } catch { /* ignore */ } }
    PROFILES = DEMO_PROFILES.slice();
    state = freshState(true);
    cloudMatchQueue.length = 0;
    resetRuntime();
    $('#chat-name').textContent = '—';
    $('#chat-ava').removeAttribute('src');
    renderAll();
    renderExplore();
    switchTab('discover');
    openAuth('login');
    toast('از حسابت خارج شدی؛ به سلامت 👋', 'info');
  }

  /* ---------------- shared ui ---------------- */
  function setBadge(sel, n) {
    const el = $(sel);
    el.textContent = fa(n);
    el.classList.toggle('hide', !n);
  }

  function updateBadges() {
    const pendingLikes = PROFILES.filter(p => state.likes.includes(p.id) && !state.swiped[p.id] && !state.matches.includes(p.id)).length;
    const unreadDemo = Object.values(state.unread || {}).reduce((a, b) => a + (b || 0), 0);
    const unreadReal = realChatIds().reduce((sum, id) => {
      const uid = onlineUidOf(id);
      return sum + (uid ? onlineUnread(uid) : realUnread(userPhoneOf(id)));
    }, 0);
    setBadge('#badge-likes', pendingLikes);
    setBadge('#badge-chats', unreadDemo + unreadReal);
    $('#streak-chip').textContent = `🔥 ${fa(state.streak)} روز`;
  }

  function switchTab(name) {
    currentTab = name;
    $$('.view').forEach(v => v.classList.toggle('active', v.dataset.view === name));
    $$('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
    if (name === 'explore') renderExplore();
    else if (name === 'posts') renderPosts();
    else if (name === 'likes') renderLikes();
    else if (name === 'chats') renderChats();
    else if (name === 'store') renderStore();
    else if (name === 'profile') renderProfile();
    else renderDeck();
    updateBadges();
  }

  function renderAll() {
    renderDeck();
    renderLikes();
    renderChats();
    renderStore();
    renderProfile();
    renderPosts();
    updateBadges();
  }

  function toast(msg, kind = 'info') {
    const wrap = $('#toast-wrap');
    const el = document.createElement('div');
    el.className = `toast toast-${kind}`;
    el.textContent = msg;
    wrap.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 350);
    }, 2800);
  }

  /* ---------------- games: منچ و مافیا ---------------- */
  const GAME_WIN_COINS = 25;
  let ludo = null;
  let ludoTimers = [];
  let mafia = null;
  let mafiaTimer = null;
  let gamesScreen = null;

  function recordGame(kind, won) {
    if (!state.games) state.games = { ludoWins: 0, ludoPlays: 0, mafiaWins: 0, mafiaPlays: 0 };
    state.games[kind + 'Plays'] = (state.games[kind + 'Plays'] || 0) + 1;
    if (won) {
      state.games[kind + 'Wins'] = (state.games[kind + 'Wins'] || 0) + 1;
      state.coins = (state.coins || 0) + GAME_WIN_COINS;
    }
    saveState();
    renderStore();
    if (won) toast(`🏆 بردی! ${fa(GAME_WIN_COINS)} سکه جایزه گرفتی 🪙`, 'ok');
  }

  function updateGamesHead(title, sub) {
    const t = $('#games-title'), s = $('#games-sub'), c = $('#games-coins');
    if (t) t.textContent = title;
    if (s) s.textContent = sub;
    if (c) c.textContent = `🪙 ${fa(state.coins || 0)}`;
  }

  function clearLudoTimers() {
    ludoTimers.forEach(id => clearTimeout(id));
    ludoTimers = [];
  }

  function clearMafiaTimer() {
    if (mafiaTimer) { clearTimeout(mafiaTimer); mafiaTimer = null; }
  }

  function closeGamesRuntime() {
    clearLudoTimers();
    clearMafiaTimer();
    ludo = null;
    mafia = null;
    gamesScreen = null;
    const gv = $('#games-view');
    if (gv) { gv.classList.remove('open'); gv.setAttribute('aria-hidden', 'true'); }
  }

  function openGames() {
    gamesScreen = 'home';
    renderGamesHome();
    openLayer($('#games-view'));
  }

  function closeGames() {
    clearLudoTimers();
    clearMafiaTimer();
    gamesScreen = null;
    closeLayer($('#games-view'));
  }

  function goGamesHome() {
    clearLudoTimers();
    clearMafiaTimer();
    gamesScreen = 'home';
    renderGamesHome();
  }

  function renderGamesHome() {
    if (gamesScreen !== 'home') return;
    const g = state.games || {};
    const ludoActive = !!(ludo && !ludo.over);
    const mafiaActive = !!(mafia && mafia.phase !== 'over');
    updateGamesHead('بازی‌ها', 'منچ و مافیا — یه دور بازی کن و سکه جایزه بگیر!');
    const body = $('#games-body');
    if (!body) return;
    body.innerHTML = `
      <div class="games-hero">
        <h2>بازی کن، ببر، سکه بگیر! 🎁</h2>
        <p>هر بار که توی منچ یا مافیا برنده بشی <b>${fa(GAME_WIN_COINS)} سکه</b> می‌گیری. بازی‌ها بدون نیاز به اینترنت و روی همین دستگاه با ربات‌ها اجرا می‌شن.</p>
      </div>
      <button class="game-card ludo" type="button" data-open-ludo>
        <span class="gc-art" aria-hidden="true">🎲</span>
        <span class="gc-body">
          <span class="gc-eyebrow">بازی تخته‌ای کلاسیک</span>
          <strong>منچ</strong>
          <span class="gc-desc">${ludoActive ? 'یه بازی در جریانه؛ برگرد و ادامه بده!' : 'با ۳ ربات رقابت کن؛ اولین نفری باش که هر ۴ مهره‌اش رو می‌رسونه خونه!'}</span>
          <span class="gc-meta">${ludoActive ? '▶ ادامهٔ بازی' : `🏆 ${fa(g.ludoWins || 0)} برد از ${fa(g.ludoPlays || 0)} بازی`}</span>
        </span>
      </button>
      <button class="game-card mafia" type="button" data-open-mafia>
        <span class="gc-art" aria-hidden="true">🕶️</span>
        <span class="gc-body">
          <span class="gc-eyebrow">بازی نقش مخفی و استنتاج</span>
          <strong>مافیا</strong>
          <span class="gc-desc">${mafiaActive ? 'یه بازی در جریانه؛ برگرد و ادامه بده!' : 'شب شهر خوابه... نقش مخفیت رو بگیر؛ مافیا رو لو بده یا به‌عنوان مافیا شهر رو تسخیر کن!'}</span>
          <span class="gc-meta">${mafiaActive ? '▶ ادامهٔ بازی' : `🏆 ${fa(g.mafiaWins || 0)} برد از ${fa(g.mafiaPlays || 0)} بازی`}</span>
        </span>
      </button>
      <p class="games-note">${icon('game', 14)} <span>منچ ۴ نفره (تو + ۳ ربات) و مافیای ۷ نفره‌ست؛ هر برد ${fa(GAME_WIN_COINS)} سکه بهت می‌ده!</span></p>
    `;
  }

  /* --- منچ --- */
  // pos: -1 در خونه، 0..50 مسیر اصلی، 51..55 ستون خونه، 56 پایان
  const LUDO_RING = [
    [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [6, 5],
    [5, 6], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6],
    [0, 7],
    [0, 8], [1, 8], [2, 8], [3, 8], [4, 8], [5, 8],
    [6, 9], [6, 10], [6, 11], [6, 12], [6, 13], [6, 14],
    [7, 14],
    [8, 14], [8, 13], [8, 12], [8, 11], [8, 10], [8, 9],
    [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8],
    [14, 7],
    [14, 6], [13, 6], [12, 6], [11, 6], [10, 6], [9, 6],
    [8, 5], [8, 4], [8, 3], [8, 2], [8, 1], [8, 0],
    [7, 0],
  ];
  const LUDO_PLAYERS = [
    { key: 'red', name: 'تو', color: '#ff4d6d', start: 14, base: [0, 9], home: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7]] },
    { key: 'green', name: 'ربات سبز', color: '#2ecc8f', start: 1, base: [0, 0], home: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5]] },
    { key: 'yellow', name: 'ربات زرد', color: '#ffc83d', start: 40, base: [9, 0], home: [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7]] },
    { key: 'blue', name: 'ربات آبی', color: '#4d9bff', start: 27, base: [9, 9], home: [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9]] },
  ];
  const LUDO_SAFE = new Set([14, 1, 40, 27, 22, 9, 48, 35]);
  const DICE_PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };

  function ludoLater(fn, ms) {
    const id = setTimeout(() => {
      ludoTimers = ludoTimers.filter(x => x !== id);
      fn();
    }, ms);
    ludoTimers.push(id);
    return id;
  }

  function diceHTML(v, rolling) {
    if (!v) return `<span class="dice dice-idle" aria-hidden="true">🎲</span>`;
    const pips = new Set(DICE_PIPS[v] || []);
    let cells = '';
    for (let i = 0; i < 9; i++) cells += `<i${pips.has(i) ? ' class="on"' : ''}></i>`;
    return `<span class="dice${rolling ? ' rolling' : ''}" role="img" aria-label="تاس ${fa(v)}">${cells}</span>`;
  }

  function newLudo() {
    clearLudoTimers();
    ludo = {
      tokens: [0, 1, 2, 3].map(() => [-1, -1, -1, -1]),
      turn: 0, dice: 0, phase: 'roll', movable: [], rolling: false, busy: false,
      winner: null, recorded: false, msg: 'تاس بریز تا بازی شروع بشه! 🎲',
    };
  }

  function ludoBaseSlot(pi, ti) {
    const pl = LUDO_PLAYERS[pi];
    const offs = [[1.82, 1.82], [4.18, 1.82], [1.82, 4.18], [4.18, 4.18]];
    return [pl.base[0] + offs[ti][0], pl.base[1] + offs[ti][1]];
  }

  function ludoTokenXY(pi, ti, pos) {
    if (pos === -1) return ludoBaseSlot(pi, ti);
    const pl = LUDO_PLAYERS[pi];
    if (pos >= 56) {
      const spread = (ti - 1.5) * 0.42;
      if (pl.key === 'red') return [6.9, 7.5 + spread];
      if (pl.key === 'green') return [7.5 + spread, 6.9];
      if (pl.key === 'yellow') return [8.1, 7.5 + spread];
      return [7.5 + spread, 8.1];
    }
    if (pos >= 51) {
      const [c, r] = pl.home[pos - 51];
      return [c + 0.5, r + 0.5];
    }
    const [c, r] = LUDO_RING[(pl.start + pos) % 52];
    return [c + 0.5, r + 0.5];
  }

  function ludoStarPoints(cx, cy) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 === 0 ? 0.3 : 0.135;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(' ');
  }

  function ludoBoardSVG() {
    let s = `<svg class="ludo-svg" viewBox="0 0 15 15" role="img" aria-label="صفحهٔ بازی منچ">`;
    s += `<rect x="0.05" y="0.05" width="14.9" height="14.9" rx="0.9" fill="#190b2c" stroke="rgba(255,255,255,.09)" stroke-width="0.07"/>`;
    LUDO_PLAYERS.forEach((pl, pi) => {
      const [bx, by] = pl.base;
      s += `<rect x="${bx + 0.28}" y="${by + 0.28}" width="5.44" height="5.44" rx="1.05" fill="${pl.color}" opacity=".9"/>`;
      s += `<rect x="${bx + 1.0}" y="${by + 1.0}" width="4" height="4" rx="0.8" fill="#190b2c" opacity=".5"/>`;
      for (let ti = 0; ti < 4; ti++) {
        const [x, y] = ludoBaseSlot(pi, ti);
        s += `<circle cx="${x}" cy="${y}" r="0.43" fill="rgba(255,255,255,.08)" stroke="${pl.color}" stroke-width="0.06"/>`;
      }
    });
    LUDO_RING.forEach(([c, r], idx) => {
      const starter = LUDO_PLAYERS.find(pl => pl.start === idx);
      const fill = starter ? starter.color : 'rgba(255,255,255,.075)';
      const stroke = starter ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.15)';
      s += `<rect x="${c + 0.07}" y="${r + 0.07}" width="0.86" height="0.86" rx="0.18" fill="${fill}" stroke="${stroke}" stroke-width="0.035"/>`;
      if (!starter && LUDO_SAFE.has(idx)) {
        s += `<polygon points="${ludoStarPoints(c + 0.5, r + 0.5)}" fill="#ffd76a" opacity=".92"/>`;
      }
    });
    LUDO_PLAYERS.forEach(pl => {
      pl.home.forEach(([c, r]) => {
        s += `<rect x="${c + 0.07}" y="${r + 0.07}" width="0.86" height="0.86" rx="0.18" fill="${pl.color}" opacity=".82" stroke="rgba(255,255,255,.32)" stroke-width="0.035"/>`;
      });
    });
    s += `<rect x="6" y="6" width="3" height="3" fill="#120722"/>`;
    s += `<polygon points="6,6 6,9 7.5,7.5" fill="#ff4d6d" opacity=".92"/>`;
    s += `<polygon points="6,6 9,6 7.5,7.5" fill="#2ecc8f" opacity=".92"/>`;
    s += `<polygon points="9,6 9,9 7.5,7.5" fill="#ffc83d" opacity=".92"/>`;
    s += `<polygon points="6,9 9,9 7.5,7.5" fill="#4d9bff" opacity=".92"/>`;
    s += `<rect x="6" y="6" width="3" height="3" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="0.05"/>`;

    const placed = [];
    LUDO_PLAYERS.forEach((pl, pi) => {
      ludo.tokens[pi].forEach((pos, ti) => {
        const [x, y] = ludoTokenXY(pi, ti, pos);
        const key = pos === -1 || pos === 56 ? `u${pi}-${ti}` : `${x.toFixed(2)}:${y.toFixed(2)}`;
        let g = placed.find(p => p.key === key);
        if (!g) { g = { key, x, y, items: [] }; placed.push(g); }
        g.items.push({ pi, ti, pos });
      });
    });
    placed.forEach(g => {
      const n = g.items.length;
      g.items.forEach((t, i) => {
        let x = g.x, y = g.y;
        let r = t.pos === 56 ? 0.23 : 0.35;
        if (n > 1) {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
          x += Math.cos(a) * 0.17;
          y += Math.sin(a) * 0.17;
          r = 0.25;
        }
        const pl = LUDO_PLAYERS[t.pi];
        const movable = t.pi === 0 && ludo.turn === 0 && ludo.phase === 'move' && ludo.movable.includes(t.ti);
        const faded = ludo.over && ludo.winner !== t.pi;
        s += `<g class="ludo-token${movable ? ' movable' : ''}${faded ? ' faded' : ''}" data-ludo-token="${t.ti}">`;
        if (movable) s += `<circle class="ludo-halo" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(r + 0.15).toFixed(2)}" fill="none" stroke="#fff" stroke-width="0.07"/>`;
        s += `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r}" fill="${pl.color}" stroke="#fff" stroke-width="0.06"/>`;
        s += `<text x="${x.toFixed(2)}" y="${(y + 0.01).toFixed(2)}" text-anchor="middle" dominant-baseline="central" font-size="${r > 0.27 ? 0.36 : 0.26}" font-weight="800" fill="#fff">${fa(t.ti + 1)}</text>`;
        s += `</g>`;
      });
    });
    s += `</svg>`;
    return s;
  }

  function ludoMovable(pi, roll) {
    const res = [];
    ludo.tokens[pi].forEach((pos, ti) => {
      if (pos === 56) return;
      if (pos === -1) { if (roll === 6) res.push(ti); return; }
      if (pos + roll <= 56) res.push(ti);
    });
    return res;
  }

  function ludoInDanger(pi, pos) {
    if (pos < 0 || pos > 50) return false;
    const idx = (LUDO_PLAYERS[pi].start + pos) % 52;
    if (LUDO_SAFE.has(idx)) return false;
    for (let oi = 0; oi < 4; oi++) {
      if (oi === pi) continue;
      const opl = LUDO_PLAYERS[oi];
      for (const op of ludo.tokens[oi]) {
        if (op < 0 || op > 50) continue;
        const dist = (idx - ((opl.start + op) % 52) + 52) % 52;
        if (dist >= 1 && dist <= 6) return true;
      }
    }
    return false;
  }

  function ludoBotChoose(pi, mov, roll) {
    const pl = LUDO_PLAYERS[pi];
    let best = mov[0], bestScore = -Infinity;
    mov.forEach(ti => {
      const pos = ludo.tokens[pi][ti];
      const target = pos === -1 ? 0 : pos + roll;
      let score = target * 0.3;
      if (pos === -1) score += 55;
      if (target === 56) score += 130;
      else if (target >= 51) score += 50;
      if (target <= 50) {
        const cellIdx = (pl.start + target) % 52;
        if (!LUDO_SAFE.has(cellIdx)) {
          ludo.tokens.forEach((other, oi) => {
            if (oi === pi) return;
            other.forEach(op => {
              if (op >= 0 && op <= 50 && (LUDO_PLAYERS[oi].start + op) % 52 === cellIdx) score += 110;
            });
          });
        }
        if (ludoInDanger(pi, target)) score -= 18;
      }
      if (pos >= 0 && ludoInDanger(pi, pos)) score += 28;
      if (score > bestScore) { bestScore = score; best = ti; }
    });
    return best;
  }

  function ludoSchedule() {
    if (!ludo || ludo.over || gamesScreen !== 'ludo') return;
    if (ludo.turn === 0 || ludo.phase !== 'roll') return;
    ludoLater(() => ludoBotTurn(), 700);
  }

  function ludoNextTurn() {
    clearLudoTimers();
    if (!ludo || ludo.over) return;
    ludo.busy = false;
    ludo.rolling = false;
    ludo.phase = 'roll';
    ludo.movable = [];
    ludo.turn = (ludo.turn + 1) % 4;
    if (ludo.turn === 0) ludo.msg = 'نوبت توئه! تاس بریز 🎲';
    renderLudo();
    ludoSchedule();
  }

  function ludoCommitMove(pi, ti, roll) {
    clearLudoTimers();
    if (!ludo || ludo.over) return;
    ludo.busy = false;
    ludo.rolling = false;
    const toks = ludo.tokens[pi];
    const pos = toks[ti];
    const target = pos === -1 ? 0 : pos + roll;
    const pl = LUDO_PLAYERS[pi];
    toks[ti] = target;
    let captured = 0;
    if (target <= 50) {
      const cellIdx = (pl.start + target) % 52;
      if (!LUDO_SAFE.has(cellIdx)) {
        ludo.tokens.forEach((other, oi) => {
          if (oi === pi) return;
          other.forEach((op, oti) => {
            if (op >= 0 && op <= 50 && (LUDO_PLAYERS[oi].start + op) % 52 === cellIdx) {
              other[oti] = -1;
              captured++;
            }
          });
        });
      }
    }
    if (target === 56) ludo.msg = pi === 0 ? 'مهره‌ات به خونه رسید! 🏠' : `مهرهٔ ${pl.name} به خونه رسید!`;
    else if (captured > 0) ludo.msg = pi === 0 ? `زدیش! ${captured > 1 ? fa(captured) + ' مهرهٔ حریف' : 'یه مهرهٔ حریف'} برگشت به خونه! 💥` : `${pl.name} یه مهرهٔ حریف رو زد و فرستادش خونه! 😬`;
    else if (pos === -1) ludo.msg = pi === 0 ? 'مهره‌ات اومد تو زمین!' : `${pl.name} یه مهره‌اش رو آورد تو زمین.`;
    else ludo.msg = pi === 0 ? 'مهره‌ات حرکت کرد.' : `${pl.name} مهره‌اش رو حرکت داد.`;

    ludo.dice = roll;
    ludo.movable = [];
    ludo.phase = 'roll';

    if (toks.every(p => p === 56)) {
      ludo.over = true;
      ludo.winner = pi;
      ludo.phase = 'over';
      if (!ludo.recorded) { ludo.recorded = true; recordGame('ludo', pi === 0); }
      renderLudo();
      return;
    }
    if (roll === 6) {
      ludo.msg = pi === 0 ? 'شیش آوردی! دوباره تاس بریز 🎲' : `${pl.name} شیش آورد و دوباره می‌ریزه.`;
      renderLudo();
      ludoSchedule();
      return;
    }
    ludo.turn = (pi + 1) % 4;
    if (ludo.turn === 0) ludo.msg = 'نوبت توئه! تاس بریز 🎲';
    renderLudo();
    ludoSchedule();
  }

  function ludoMoveToken(pi, ti) {
    if (!ludo || ludo.over || ludo.turn !== pi || ludo.phase !== 'move') return;
    if (pi === 0 && !ludo.movable.includes(ti)) return;
    ludoCommitMove(pi, ti, ludo.dice);
  }

  function ludoClickToken(ti) {
    if (!ludo || ludo.over || ludo.turn !== 0 || ludo.phase !== 'move') return;
    if (!ludo.movable.includes(ti)) return;
    ludoMoveToken(0, ti);
  }

  function ludoRoll() {
    if (!ludo || ludo.over || ludo.turn !== 0 || ludo.phase !== 'roll' || ludo.busy || ludo.rolling) return;
    const roll = 1 + Math.floor(Math.random() * 6);
    ludo.busy = true;
    ludo.rolling = true;
    ludo.dice = 1 + Math.floor(Math.random() * 6);
    ludo.msg = 'تاس داره می‌چرخه...';
    renderLudo();
    ludoLater(() => {
      if (!ludo || ludo.over) return;
      ludo.rolling = false;
      ludo.dice = roll;
      const mov = ludoMovable(0, roll);
      if (!mov.length) {
        ludo.msg = `تاس ${fa(roll)} اومد ولی هیچ مهره‌ای نمی‌تونه حرکت کنه!`;
        renderLudo();
        ludoLater(() => { if (ludo && !ludo.over && ludo.turn === 0 && ludo.phase === 'roll') ludoNextTurn(); }, 1000);
        return;
      }
      if (mov.length === 1) {
        ludo.phase = 'move';
        ludo.movable = mov;
        ludo.msg = `تاس ${fa(roll)} — مهره‌ات داره حرکت می‌کنه...`;
        renderLudo();
        ludoLater(() => ludoMoveToken(0, mov[0]), 550);
        return;
      }
      ludo.busy = false;
      ludo.phase = 'move';
      ludo.movable = mov;
      ludo.msg = `تاس ${fa(roll)} — کدوم مهره رو حرکت می‌دی؟`;
      renderLudo();
    }, 480);
  }

  function ludoBotTurn() {
    if (!ludo || ludo.over || gamesScreen !== 'ludo') return;
    const pi = ludo.turn;
    if (pi === 0 || ludo.phase !== 'roll' || ludo.busy) return;
    const roll = 1 + Math.floor(Math.random() * 6);
    const pl = LUDO_PLAYERS[pi];
    ludo.busy = true;
    ludo.rolling = true;
    ludo.dice = 1 + Math.floor(Math.random() * 6);
    ludo.msg = `${pl.name} تاس می‌ریزه...`;
    renderLudo();
    ludoLater(() => {
      if (!ludo || ludo.over || ludo.turn !== pi) return;
      ludo.rolling = false;
      ludo.dice = roll;
      const mov = ludoMovable(pi, roll);
      if (!mov.length) {
        ludo.msg = `${pl.name} تاس ${fa(roll)} آورد ولی نتونست حرکت کنه.`;
        renderLudo();
        ludoLater(() => { if (ludo && !ludo.over && ludo.turn === pi && ludo.phase === 'roll') ludoNextTurn(); }, 850);
        return;
      }
      const best = ludoBotChoose(pi, mov, roll);
      ludo.msg = `${pl.name} تاس ${fa(roll)} آورد...`;
      renderLudo();
      ludoLater(() => {
        if (!ludo || ludo.over || ludo.turn !== pi) return;
        ludoCommitMove(pi, best, roll);
      }, 420);
    }, 470);
  }

  function renderLudo() {
    if (!ludo || gamesScreen !== 'ludo') return;
    const body = $('#games-body');
    if (!body) return;
    updateGamesHead('منچ 🎲', ludo.over ? 'بازی تموم شد!' : 'تو در برابر ۳ ربات');
    const pl = LUDO_PLAYERS[ludo.turn];
    let turnText;
    if (ludo.over) turnText = ludo.winner === 0 ? '🎉 بازی تموم شد — تو بردی!' : `بازی تموم شد — ${LUDO_PLAYERS[ludo.winner].name} برد`;
    else if (ludo.turn === 0) turnText = ludo.phase === 'move' ? '👆 یه مهره رو انتخاب کن' : '🎲 نوبت توئه — تاس بریز!';
    else turnText = `⏳ نوبت ${pl.name}ه...`;
    const chips = LUDO_PLAYERS.map((p, i) => {
      const home = ludo.tokens[i].filter(x => x === 56).length;
      return `<span class="ludo-pchip${i === ludo.turn && !ludo.over ? ' active' : ''}${i === 0 ? ' me' : ''}" style="--c:${p.color}">
        <i></i><span>${i === 0 ? 'تو' : p.name.replace('ربات ', '')}</span><b>${fa(home)}/۴</b>
      </span>`;
    }).join('');
    const canRoll = !ludo.over && ludo.turn === 0 && ludo.phase === 'roll' && !ludo.busy && !ludo.rolling;
    let actionHTML;
    if (ludo.over) {
      const win = ludo.winner === 0;
      actionHTML = `
        <div class="game-result ${win ? 'win' : 'lose'}">
          <div class="gr-emoji">${win ? '🏆' : '🤖'}</div>
          <h3>${win ? 'آفرین! تو بردی!' : `${LUDO_PLAYERS[ludo.winner].name} برد!`}</h3>
          <p>${win ? `هر ۴ مهره‌ات رو رسوندی خونه و ${fa(GAME_WIN_COINS)} سکه جایزه گرفتی 🪙` : 'این دفعه ربات جلو زد؛ یه بار دیگه امتحان کن!'}</p>
          <div class="gr-actions">
            <button class="btn btn-primary" type="button" data-ludo-new>بازی دوباره</button>
            <button class="btn btn-ghost" type="button" data-games-home>بازگشت به بازی‌ها</button>
          </div>
        </div>`;
    } else {
      const rollLabel = ludo.turn !== 0 ? 'نوبت ربات...' : (ludo.phase === 'roll' ? 'بریز تاس 🎲' : 'مهره رو انتخاب کن');
      actionHTML = `
        <div class="ludo-controls">
          ${diceHTML(ludo.dice || 0, ludo.rolling)}
          <button class="btn btn-primary ludo-roll-btn" type="button" data-ludo-roll ${canRoll ? '' : 'disabled'}>${rollLabel}</button>
        </div>`;
    }
    body.innerHTML = `
      <div class="ludo-top">
        <div class="ludo-turn">${esc(turnText)}</div>
        <button class="mini-btn" type="button" data-ludo-new>شروع دوباره</button>
      </div>
      <div class="ludo-msg">${esc(ludo.msg || '')}</div>
      <div class="ludo-players">${chips}</div>
      <div class="ludo-board-wrap">${ludoBoardSVG()}</div>
      ${actionHTML}
    `;
  }

  function openLudo() {
    gamesScreen = 'ludo';
    if (!ludo || ludo.over) newLudo();
    else { ludo.busy = false; ludo.rolling = false; }
    renderLudo();
    ludoSchedule();
  }

  /* --- مافیا --- */
  const ROLE_INFO = {
    mafia: { name: 'مافیا', emoji: '🕶️', color: '#ff5c7a', desc: 'شب‌ها با هم‌دستت یه نفر رو از بازی خارج می‌کنی. روزها باید مخفی بمونی و شهروندها رو به اشتباه بندازی تا مافیا شهر رو بگیره!' },
    doctor: { name: 'دکتر', emoji: '💊', color: '#2ecc8f', desc: 'هر شب یه نفر رو (حتی خودت رو) انتخاب می‌کنی؛ اگه مافیا همون شب سراغش بره، نجات پیدا می‌کنه!' },
    detective: { name: 'کارآگاه', emoji: '🕵️', color: '#5aa9ff', desc: 'هر شب هویت یه نفر رو بررسی می‌کنی و می‌فهمی مافیا هست یا نه. روزها با حرفت و رأیت مافیا رو لو بده!' },
    citizen: { name: 'شهروند', emoji: '🙋', color: '#ffc83d', desc: 'قدرت ویژه نداری؛ فقط حرف‌ها رو بشنو، به شواهد دقت کن و به مافیا رأی بده تا شهر نجات پیدا کنه!' },
  };
  const MAFIA_BOTS = [
    { id: 'sara', name: 'سارا', img: 'assets/sara.png' },
    { id: 'amir', name: 'امیر', img: 'assets/amir.png' },
    { id: 'negar', name: 'نگار', img: 'assets/negar.png' },
    { id: 'kian', name: 'کیان', img: 'assets/kian.png' },
    { id: 'leila', name: 'لیلا', img: 'assets/leila.png' },
    { id: 'parsa', name: 'پارسا', img: 'assets/parsa.png' },
  ];

  function mfById(id) {
    return mafia ? mafia.players.find(p => p.id === id) || null : null;
  }
  function mfAlive() { return mafia.players.filter(p => p.alive); }
  function mfAliveMafias() { return mafia.players.filter(p => p.alive && p.role === 'mafia'); }
  function mfAliveGood() { return mafia.players.filter(p => p.alive && p.role !== 'mafia'); }

  function mfAddSus(bot, targetId, amount) {
    if (!bot || bot.isYou || bot.id === targetId) return;
    bot.sus[targetId] = (bot.sus[targetId] || 0) + amount;
  }

  function newMafia() {
    clearMafiaTimer();
    const roles = ['mafia', 'mafia', 'doctor', 'detective', 'citizen', 'citizen', 'citizen'];
    for (let i = roles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [roles[i], roles[j]] = [roles[j], roles[i]];
    }
    const you = { id: 'you', name: 'تو', img: (state.user && state.user.img) || 'assets/aria.png', isYou: true };
    const players = [you, ...MAFIA_BOTS.map(b => ({ id: b.id, name: b.name, img: b.img }))];
    players.forEach((p, i) => {
      p.role = roles[i];
      p.alive = true;
      p.sus = {};
      p.checked = [];
      p.knows = null;
    });
    players.forEach(bot => {
      if (bot.isYou) return;
      players.forEach(other => {
        if (other.id === bot.id) return;
        if (bot.role === 'mafia' && other.role === 'mafia') bot.sus[other.id] = -99;
        else bot.sus[other.id] = Math.random() * 1.5;
      });
    });
    mafia = {
      players, day: 1, phase: 'role', log: [], sel: null, night: null,
      playerKnows: {}, over: null, recorded: false, youWin: false,
    };
  }

  function mafiaLater(fn, ms) {
    clearMafiaTimer();
    mafiaTimer = setTimeout(() => { mafiaTimer = null; fn(); }, ms);
  }

  function mafiaNight() {
    clearMafiaTimer();
    if (!mafia) return;
    mafia.phase = 'night';
    mafia.sel = null;
    mafia.night = { kill: null, save: null };
    mafia.log.push({ icon: '🌙', text: `شب ${fa(mafia.day)} فرا رسید؛ شهر به خواب رفت...` });
    renderMafia();
    mafiaEnsureFlow();
  }

  function mafiaNightTargets() {
    if (!mafia || mafia.phase !== 'night') return [];
    const you = mafia.players[0];
    if (!you.alive) return [];
    if (you.role === 'mafia') return mfAliveGood();
    if (you.role === 'doctor') return mfAlive();
    if (you.role === 'detective') return mfAlive().filter(p => !p.isYou);
    return [];
  }

  function mafiaNightIsAuto() {
    if (!mafia || mafia.phase !== 'night') return false;
    const you = mafia.players[0];
    return !you.alive || you.role === 'citizen';
  }

  function mafiaEnsureFlow() {
    if (!mafia || gamesScreen !== 'mafia') return;
    clearMafiaTimer();
    if (mafiaNightIsAuto()) {
      mafiaLater(() => {
        if (mafia && mafia.phase === 'night' && gamesScreen === 'mafia') mafiaResolveNight();
      }, 1500);
    } else if (mafia.phase === 'day' && !mafia.players[0].alive) {
      mafiaLater(() => {
        if (mafia && mafia.phase === 'day' && gamesScreen === 'mafia') mafiaCastVotes(null);
      }, 1400);
    }
  }

  function mafiaResolveNight(playerTargetId) {
    clearMafiaTimer();
    if (!mafia || mafia.phase !== 'night') return;
    const night = mafia.night || (mafia.night = { kill: null, save: null });
    const you = mafia.players[0];
    const byId = id => mafia.players.find(p => p.id === id) || null;

    if (you.alive && you.role === 'mafia' && playerTargetId && byId(playerTargetId)) night.kill = playerTargetId;
    if (!night.kill) {
      const mafiaBot = mafia.players.find(p => !p.isYou && p.alive && p.role === 'mafia');
      if (mafiaBot) {
        const victims = mfAliveGood();
        if (victims.length) {
          const special = victims.find(v => v.role === 'detective' && Math.random() < 0.4);
          night.kill = (special || rand(victims)).id;
        }
      }
    }

    if (you.alive && you.role === 'doctor' && playerTargetId && byId(playerTargetId)) night.save = playerTargetId;
    if (!night.save) {
      const docBot = mafia.players.find(p => !p.isYou && p.alive && p.role === 'doctor');
      if (docBot) {
        const alive = mfAlive();
        if (alive.length) night.save = rand(alive).id;
      }
    }

    if (you.alive && you.role === 'detective' && playerTargetId) {
      const t = byId(playerTargetId);
      if (t) {
        mafia.playerKnows[t.id] = t.role === 'mafia' ? 'mafia' : 'good';
        mafia.log.push({ icon: '🕵️', text: `نتیجهٔ تحقیقت: ${t.name} ${t.role === 'mafia' ? 'مافیا بود! 🚨' : 'شهروند بود ✅'}`, priv: true });
      }
    }

    let killed = null;
    if (night.kill && night.kill !== night.save) {
      const v = byId(night.kill);
      if (v && v.alive) { v.alive = false; killed = v; }
    }
    if (killed) {
      const R = ROLE_INFO[killed.role];
      mafia.log.push({ icon: '☀️', text: `صبح شد... خبر بد: ${killed.name} دیشب از بازی خارج شد! نقش او «${R.name}» ${R.emoji} بود.` });
    } else {
      mafia.log.push({ icon: '☀️', text: 'صبح شد؛ شب آرومی بود و کسی از بازی خارج نشد.' });
      if (you.alive && you.role === 'doctor' && night.kill && night.save === night.kill) {
        const saved = byId(night.kill);
        if (saved) mafia.log.push({ icon: '💊', text: `دیشب ${saved.name} رو از چنگ مافیا نجات دادی!`, priv: true });
      }
    }

    const detBot = mafia.players.find(p => !p.isYou && p.alive && p.role === 'detective');
    if (detBot && !detBot.knows) {
      const cands = mfAlive().filter(p => p.id !== detBot.id && !detBot.checked.includes(p.id));
      if (cands.length) {
        const t = rand(cands);
        detBot.checked.push(t.id);
        if (t.role === 'mafia') { detBot.knows = t.id; mfAddSus(detBot, t.id, 100); }
        else mfAddSus(detBot, t.id, -0.6);
      }
    }

    if (mafiaCheckOver()) { renderMafia(); return; }
    mafiaDay();
  }

  function mafiaDay() {
    clearMafiaTimer();
    if (!mafia) return;
    mafia.phase = 'day';
    mafia.sel = null;
    mafia.log.push({ icon: '💬', text: `روز ${fa(mafia.day)}: شهر برای پیدا کردن مافیا دور هم جمع شدن.` });
    mafiaTalk();
    renderMafia();
    mafiaEnsureFlow();
  }

  function mafiaTalk() {
    const talkers = mafia.players.filter(p => p.alive && !p.isYou);
    talkers.sort(() => Math.random() - 0.5);
    talkers.forEach(bot => {
      const options = mfAlive().filter(p => p.id !== bot.id && !(bot.role === 'mafia' && p.role === 'mafia'));
      if (!options.length) return;
      let target = null;
      if (bot.role === 'detective' && bot.knows) target = options.find(p => p.id === bot.knows) || null;
      if (!target) {
        let bestScore = -Infinity;
        options.forEach(p => {
          const score = (bot.sus[p.id] || 0) + Math.random() * 1.6;
          if (score > bestScore) { bestScore = score; target = p; }
        });
      }
      if (!target) return;
      if (bot.role === 'detective' && bot.knows === target.id) {
        mafia.log.push({ icon: '💬', speaker: bot.name, text: rand([`قسم می‌خورم ${target.name} مافیاست! بهش رأی بدید!`, `من مطمئنم ${target.name} مافیاست؛ شواهدش رو دارم!`]) });
        mfAlive().forEach(b => { if (b.role !== 'mafia') mfAddSus(b, target.id, 2.5); });
        if (target.role === 'mafia') mfAddSus(target, bot.id, 3);
      } else {
        mafia.log.push({ icon: '💬', speaker: bot.name, text: rand([
          `به نظرم ${target.name} خیلی مشکوکه...`,
          `من از اول به ${target.name} شک داشتم.`,
          `${target.name} خیلی ساکت بود، حتماً چیزی پنهون می‌کنه!`,
          `اگه به من باشه، امروز به ${target.name} رأی می‌دم.`,
          `رفتار ${target.name} اصلاً طبیعی نیست...`,
        ]) });
        mfAlive().forEach(b => { if (b.role !== 'mafia') mfAddSus(b, target.id, 1.1); });
      }
    });
  }

  function mafiaCastVotes(playerVoteId) {
    clearMafiaTimer();
    if (!mafia || mafia.phase !== 'day') return;
    const you = mafia.players[0];
    const alive = mfAlive();
    const byId = id => mafia.players.find(p => p.id === id) || null;
    const chosen = byId(playerVoteId);
    const voteId = you.alive && chosen && chosen.alive && chosen.id !== 'you' ? chosen.id : null;

    if (voteId) {
      const targetPl = byId(voteId);
      alive.forEach(b => {
        if (b.isYou || b.id === voteId) return;
        if (b.role === 'mafia') {
          if (targetPl.role === 'mafia') mfAddSus(b, 'you', 1.4);
          return;
        }
        mfAddSus(b, voteId, 1.2);
      });
    }

    const votes = [];
    if (you.alive) votes.push({ voterId: 'you', targetId: voteId });
    alive.forEach(bot => {
      if (bot.isYou) return;
      let targetId = null;
      if (bot.knows) {
        const k = alive.find(p => p.id === bot.knows && p.id !== bot.id);
        if (k) targetId = k.id;
      }
      if (!targetId) {
        const options = alive.filter(p => p.id !== bot.id && !(bot.role === 'mafia' && p.role === 'mafia'));
        let bestScore = -Infinity;
        options.forEach(p => {
          const score = (bot.sus[p.id] || 0) + Math.random() * 1.2;
          if (score > bestScore) { bestScore = score; targetId = p.id; }
        });
      }
      votes.push({ voterId: bot.id, targetId });
    });

    const tally = {};
    votes.forEach(v => { if (v.targetId) tally[v.targetId] = (tally[v.targetId] || 0) + 1; });
    votes.forEach(v => {
      const voter = byId(v.voterId);
      const target = v.targetId ? byId(v.targetId) : null;
      mafia.log.push({ icon: '🗳️', text: `${voter ? voter.name : '—'} رأی داد به ${target ? target.name : 'کس خاصی (ممتنع)'}` });
    });
    const max = Math.max(0, ...Object.values(tally));
    const top = Object.keys(tally).filter(id => tally[id] === max);
    if (max > 0 && top.length === 1) {
      const out = byId(top[0]);
      if (out && out.alive) {
        out.alive = false;
        const R = ROLE_INFO[out.role];
        mafia.log.push({ icon: '⚖️', text: `${out.name} با ${fa(max)} رأی از بازی خارج شد! نقش او «${R.name}» ${R.emoji} بود.` });
      }
    } else {
      mafia.log.push({ icon: '⚖️', text: 'رأی‌ها مساوی شد؛ امروز کسی از بازی خارج نشد!' });
    }
    mafia.sel = null;
    if (mafiaCheckOver()) { renderMafia(); return; }
    mafia.phase = 'dayResult';
    renderMafia();
  }

  function mafiaCheckOver() {
    const maf = mfAliveMafias().length;
    const good = mfAliveGood().length;
    if (maf === 0) mafia.over = { winner: 'good' };
    else if (maf >= good) mafia.over = { winner: 'mafia' };
    if (!mafia.over) return false;
    mafia.phase = 'over';
    mafia.sel = null;
    if (!mafia.recorded) {
      mafia.recorded = true;
      mafia.youWin = (mafia.players[0].role === 'mafia') === (mafia.over.winner === 'mafia');
      recordGame('mafia', mafia.youWin);
    }
    return true;
  }

  function mfPickableIds() {
    if (!mafia) return [];
    if (mafia.phase === 'night') return mafiaNightTargets().map(p => p.id);
    if (mafia.phase === 'day') {
      const you = mafia.players[0];
      if (!you.alive) return [];
      return mafia.players.filter(p => p.alive && !p.isYou).map(p => p.id);
    }
    return [];
  }

  function mfKnownTag(p) {
    const you = mafia.players[0];
    const R = ROLE_INFO[p.role];
    if (mafia.phase === 'over') return `<i class="mf-tag ${p.role === 'mafia' ? 'mafia' : 'good'}">${R.emoji} ${R.name}</i>`;
    if (p.isYou) return `<i class="mf-tag me">${R.emoji} ${R.name}</i>`;
    if (!p.alive) return `<i class="mf-tag deadtag">${R.emoji} ${R.name}</i>`;
    if (you.role === 'mafia' && p.role === 'mafia') return `<i class="mf-tag ally">🤝 همدست</i>`;
    if (mafia.playerKnows[p.id]) {
      return mafia.playerKnows[p.id] === 'mafia'
        ? `<i class="mf-tag mafia">🚨 مافیا</i>`
        : `<i class="mf-tag good">✅ شهروند</i>`;
    }
    return `<i class="mf-tag unknown">ناشناس</i>`;
  }

  function mfCardHTML(p, pickable) {
    const sel = mafia.sel === p.id;
    const isPick = pickable.includes(p.id);
    return `<button class="mf-pcard${p.isYou ? ' me' : ''}${p.alive ? '' : ' dead'}${isPick ? ' pickable' : ''}${sel ? ' selected' : ''}" type="button" data-mf-pick="${p.id}" ${isPick ? '' : 'disabled'}>
      <span class="mf-pava"><img src="${esc(p.img)}" alt="" draggable="false" />${p.alive ? '' : '<i class="mf-x">✖</i>'}</span>
      <span class="mf-pinfo"><b>${esc(p.isYou ? 'تو' : p.name)}</b>${mfKnownTag(p)}</span>
    </button>`;
  }

  function renderMafia() {
    if (!mafia || gamesScreen !== 'mafia') return;
    const body = $('#games-body');
    if (!body) return;
    const you = mafia.players[0];
    const R = ROLE_INFO;
    const sub = mafia.phase === 'over' ? 'پایان بازی' : (mafia.phase === 'night' ? 'شب شهر خوابه...' : (mafia.phase === 'role' ? 'نقشت رو ببین!' : 'شهروندها بیدارن!'));
    updateGamesHead('مافیا 🕶️', sub);

    if (mafia.phase === 'role') {
      const mates = mafia.players.filter(p => !p.isYou && p.role === 'mafia');
      body.innerHTML = `
        <div class="mf-rolecard" style="--rc:${R[you.role].color}">
          <span class="mf-role-emoji">${R[you.role].emoji}</span>
          <p class="mf-role-eyebrow">نقش مخفی تو</p>
          <h2>${R[you.role].name}</h2>
          <p class="mf-role-desc">${R[you.role].desc}</p>
          ${you.role === 'mafia' ? `<p class="mf-ally">🤝 همدست تو: <b>${mates.map(m => esc(m.name)).join('، ')}</b></p>` : ''}
          <p class="mf-role-note">۷ بازیکن: ۲ مافیا، ۱ دکتر، ۱ کارآگاه و ۳ شهروند. هویتت رو مخفی نگه دار!</p>
        </div>
        <div class="mf-actions">
          <button class="btn btn-primary" type="button" data-mafia-start>شروع شب اول 🌙</button>
        </div>`;
      return;
    }

    const pickable = mfPickableIds();
    const selPl = mafia.sel ? mfById(mafia.sel) : null;
    const logHTML = mafia.log.map(l => `<div class="mf-line${l.priv ? ' priv' : ''}">${l.icon ? `<span class="mf-ico">${l.icon}</span>` : ''}<span>${l.speaker ? `<b>${esc(l.speaker)}:</b> ` : ''}${esc(l.text)}</span></div>`).join('');

    let phaseChip = '', hint = '', actionsHTML = '';
    if (mafia.phase === 'night') {
      phaseChip = `🌙 شب ${fa(mafia.day)}`;
      if (mafiaNightIsAuto()) {
        hint = you.alive ? 'شهر خوابیده... چشماتو ببند و منتظر صبح باش 😴' : 'تو از بازی خارج شدی؛ شب رو تماشا کن 👻';
      } else if (you.role === 'mafia') {
        hint = '🕶️ قربانی امشبت رو انتخاب کن (یکی رو بزن، بعد تأیید کن).';
        if (selPl) actionsHTML = `<button class="btn btn-primary" type="button" data-mafia-confirm>حذف ${esc(selPl.name)} — تأیید</button>`;
      } else if (you.role === 'doctor') {
        hint = '💊 امشب کی رو نجات می‌دی؟ (می‌تونی خودت رو هم انتخاب کنی)';
        if (selPl) actionsHTML = `<button class="btn btn-primary" type="button" data-mafia-confirm>نجات ${esc(selPl.name)} — تأیید</button>`;
      } else {
        hint = '🕵️ امشب هویت کی رو بررسی می‌کنی؟';
        if (selPl) actionsHTML = `<button class="btn btn-primary" type="button" data-mafia-confirm>بررسی ${esc(selPl.name)} — تأیید</button>`;
      }
    } else if (mafia.phase === 'day') {
      phaseChip = `☀️ روز ${fa(mafia.day)}`;
      if (you.alive) {
        hint = '🗳️ به کی رأی می‌دی؟ یکی رو انتخاب کن و رأیت رو ثبت کن.';
        actionsHTML = `${selPl ? `<button class="btn btn-primary" type="button" data-mafia-confirm>رأی به ${esc(selPl.name)}</button>` : ''}
          <button class="btn btn-ghost" type="button" data-mafia-abstain>رأی ممتنع</button>`;
      } else {
        hint = '👻 تو خارج شدی؛ ربات‌ها دارن رأی‌گیری می‌کنن...';
        actionsHTML = `<button class="btn btn-ghost" type="button" data-mafia-auto>ادامه</button>`;
      }
    } else if (mafia.phase === 'dayResult') {
      phaseChip = `☀️ روز ${fa(mafia.day)}`;
      hint = 'نتیجهٔ رأی‌گیری مشخص شد؛ حالا نوبت شب بعده.';
      actionsHTML = `<button class="btn btn-primary" type="button" data-mafia-next>ادامه به شب بعد 🌙</button>`;
    } else {
      phaseChip = '🏁 پایان بازی';
    }

    let overHTML = '';
    if (mafia.phase === 'over' && mafia.over) {
      const goodWin = mafia.over.winner === 'good';
      overHTML = `
        <div class="game-result ${mafia.youWin ? 'win' : 'lose'}">
          <div class="gr-emoji">${goodWin ? '🎉' : '🕶️'}</div>
          <h3>${goodWin ? 'شهروندها بردن!' : 'مافیا بردن!'}</h3>
          <p>${mafia.youWin ? `تو توی تیم برنده بودی و ${fa(GAME_WIN_COINS)} سکه جایزه گرفتی 🪙` : 'این دفعه تیم مقابل برنده شد؛ یه بار دیگه شانس بیار!'}</p>
          <p class="gr-sub">نقش تو: ${R[you.role].emoji} ${R[you.role].name}</p>
          <div class="gr-actions">
            <button class="btn btn-primary" type="button" data-mafia-new>بازی دوباره</button>
            <button class="btn btn-ghost" type="button" data-games-home>بازگشت به بازی‌ها</button>
          </div>
        </div>`;
    }

    body.innerHTML = `
      <div class="mf-top">
        <span class="mf-phase ${mafia.phase}">${phaseChip}</span>
        <span class="mf-rolechip" style="--rc:${R[you.role].color}">${R[you.role].emoji} نقش تو: ${R[you.role].name}${you.alive ? '' : ' (خارج‌شده)'}</span>
        <button class="mini-btn" type="button" data-mafia-new>شروع دوباره</button>
      </div>
      ${overHTML}
      ${hint ? `<p class="mf-hint">${hint}</p>` : ''}
      <div class="mf-players">${mafia.players.map(p => mfCardHTML(p, pickable)).join('')}</div>
      ${actionsHTML ? `<div class="mf-actions">${actionsHTML}</div>` : ''}
      <div class="mf-log" id="mafia-log">${logHTML}</div>
    `;
    const lg = $('#mafia-log');
    if (lg) lg.scrollTop = lg.scrollHeight;
  }

  function mafiaPick(id) {
    if (!mafia || !mfPickableIds().includes(id)) return;
    if (mafia.sel === id) {
      mafia.sel = null;
      if (mafia.phase === 'night') mafiaResolveNight(id);
      else if (mafia.phase === 'day') mafiaCastVotes(id);
      return;
    }
    mafia.sel = id;
    renderMafia();
  }

  function mafiaConfirmSel() {
    if (!mafia || !mafia.sel) return;
    const id = mafia.sel;
    if (!mfPickableIds().includes(id)) return;
    mafia.sel = null;
    if (mafia.phase === 'night') mafiaResolveNight(id);
    else if (mafia.phase === 'day') mafiaCastVotes(id);
  }

  function mafiaAbstain() {
    if (!mafia || mafia.phase !== 'day' || !mafia.players[0].alive) return;
    mafia.sel = null;
    mafiaCastVotes(null);
  }

  function openMafia() {
    gamesScreen = 'mafia';
    if (!mafia || mafia.phase === 'over') newMafia();
    renderMafia();
    mafiaEnsureFlow();
  }

  /* ---------------- events ---------------- */
  // tabs
  $('#tabbar').addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (btn) switchTab(btn.dataset.tab);
  });

  // discover buttons
  $('#btn-like').addEventListener('click', () => triggerAction('like'));
  $('#btn-nope').addEventListener('click', () => triggerAction('pass'));
  $('#btn-super').addEventListener('click', () => triggerAction('super'));
  $('#btn-replay').addEventListener('click', () => {
    let changed = false;
    Object.keys(state.swiped).forEach(id => {
      if (state.swiped[id] === 'pass') { delete state.swiped[id]; changed = true; }
    });
    if (!changed) {
      toast('همهٔ کارت‌ها رو پسندیدی؛ سراغ پیام‌هات برو 💌', 'info');
      return;
    }
    saveState();
    renderDeck(); renderLikes(); updateBadges(); refreshExplore();
    toast('کارت‌های ردشده برگشتن! این بار با دقت انتخاب کن 💫', 'info');
  });

  // likes view
  $('#view-likes').addEventListener('click', e => {
    const likeBtn = e.target.closest('[data-like-id]');
    if (likeBtn) { likeBack(likeBtn.dataset.likeId); return; }
    const chatBtn = e.target.closest('[data-chat-id]');
    if (chatBtn) { openChat(chatBtn.dataset.chatId); return; }
    if (e.target.closest('[data-go-discover]')) switchTab('discover');
  });

  // explore view
  $('#view-explore').addEventListener('input', e => {
    if (e.target.id === 'explore-q') {
      exploreQuery = e.target.value;
      renderExploreGrid();
    }
  });
  $('#view-explore').addEventListener('click', e => {
    const chip = e.target.closest('.ex-chip');
    if (chip) {
      exploreFilter = chip.dataset.tag;
      $$('.ex-chip', $('#explore-chips')).forEach(c => c.classList.toggle('active', c.dataset.tag === exploreFilter));
      renderExploreGrid();
      return;
    }
    if (e.target.closest('[data-explore-clear]')) {
      exploreQuery = '';
      exploreFilter = 'همه';
      renderExplore();
      return;
    }
    const card = e.target.closest('[data-explore-id]');
    if (card) openExploreProfile(card.dataset.exploreId);
  });
  $('#explore-sheet').addEventListener('click', e => {
    if (e.target === e.currentTarget || e.target.closest('[data-close-sheet]')) {
      closeLayer($('#explore-sheet'));
      return;
    }
    const chatBtn = e.target.closest('[data-explore-chat]');
    if (chatBtn) {
      closeLayer($('#explore-sheet'));
      openChat(chatBtn.dataset.exploreChat);
      return;
    }
    const likeBtn = e.target.closest('[data-explore-like]');
    if (likeBtn) exploreLike(likeBtn.dataset.exploreLike);
  });

  // posts view
  $('#view-posts').addEventListener('input', e => {
    if (e.target.id === 'post-body') postDraft = e.target.value;
  });
  $('#view-posts').addEventListener('change', e => {
    if (e.target.id === 'post-img-input') {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      pickPostImage(f);
    }
  });
  $('#view-posts').addEventListener('click', e => {
    if (e.target.closest('#post-submit')) { publishPost(); return; }
    const clear = e.target.closest('[data-post-img-clear]');
    if (clear) {
      postImage = '';
      const prev = $('#post-preview');
      if (prev) { prev.hidden = true; prev.innerHTML = ''; }
      return;
    }
    const likeBtn = e.target.closest('[data-post-like]');
    if (likeBtn) { togglePostLike(likeBtn.dataset.postLike); return; }
    const delBtn = e.target.closest('[data-post-del]');
    if (delBtn) askDeletePost(delBtn.dataset.postDel);
  });

  // chats view
  $('#view-chats').addEventListener('click', e => {
    const row = e.target.closest('[data-chat-id]');
    if (row) { openChat(row.dataset.chatId); return; }
    if (e.target.closest('[data-go-discover]')) switchTab('discover');
  });

  // store view
  $('#view-store').addEventListener('click', e => {
    const btn = e.target.closest('[data-buy]');
    if (btn) buyStoreItem(btn.dataset.buy);
  });

  // profile view
  $('#view-profile').addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const a = btn.dataset.action;
    if (a === 'edit') openEdit();
    else if (a === 'store') switchTab('store');
    else if (a === 'games') openGames();
    else if (a === 'install') installApp();
    else if (a === 'safe') {
      toast(Cloud.enabled && Cloud.myUid
        ? '🔒 اطلاعات و گفتگوهات روی سرور عشق ابدی ذخیره می‌شه و فقط خودت و طرف مقابل بهش دسترسی دارید.'
        : '🔒 اطلاعات و گفتگوهات فقط روی همین دستگاه ذخیره می‌شه و جایی ارسال نمی‌شه.', 'info');
    }
    else if (a === 'reset') {
      openConfirm({
        title: 'همه‌چیز از نو؟',
        text: Cloud.enabled && Cloud.myUid
          ? 'مچ‌ها و گفتگوهای این دستگاه پاک می‌شه و همه‌چیز از نو شروع می‌شه؛ اطلاعات حسابت روی سرور می‌مونه.'
          : 'همهٔ مچ‌ها، گفتگوها و تغییرات پروفایل پاک می‌شه و به حالت اول برمی‌گردی.',
        okLabel: 'آره، پاک کن',
        onOk: resetAll,
      });
    }
    else if (a === 'logout') {
      openConfirm({
        title: 'خروج از حساب؟',
        text: Cloud.enabled && Cloud.myUid
          ? 'از حسابت خارج می‌شی؛ هر وقت خواستی با شماره و رمزت دوباره وارد شو.'
          : 'حساب، مچ‌ها و گفتگوهات روی همین دستگاه می‌مونه؛ هر وقت خواستی با شماره‌ت دوباره وارد شو.',
        okLabel: 'خروج',
        onOk: logout,
      });
    }
  });
  $('#view-profile').addEventListener('change', e => {
    if (e.target.id === 'set-notif') {
      state.notif = e.target.checked;
      saveState();
      toast(state.notif ? 'اعلان‌ها روشن شد 🔔' : 'اعلان‌ها خاموش شد 🔕', 'info');
    }
  });

  // games
  $('#games-back').addEventListener('click', () => {
    if (gamesScreen === 'home' || !gamesScreen) closeGames();
    else goGamesHome();
  });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-open-games]')) openGames();
  });
  $('#games-body').addEventListener('click', e => {
    if (e.target.closest('[data-open-ludo]')) { openLudo(); return; }
    if (e.target.closest('[data-open-mafia]')) { openMafia(); return; }
    if (e.target.closest('[data-games-home]')) { goGamesHome(); return; }
    if (e.target.closest('[data-ludo-new]')) { gamesScreen = 'ludo'; newLudo(); renderLudo(); return; }
    if (e.target.closest('[data-ludo-roll]')) { ludoRoll(); return; }
    const tok = e.target.closest('[data-ludo-token]');
    if (tok) { ludoClickToken(Number(tok.dataset.ludoToken)); return; }
    if (e.target.closest('[data-mafia-start]')) { if (mafia && mafia.phase === 'role') mafiaNight(); return; }
    if (e.target.closest('[data-mafia-confirm]')) { mafiaConfirmSel(); return; }
    if (e.target.closest('[data-mafia-abstain]')) { mafiaAbstain(); return; }
    if (e.target.closest('[data-mafia-auto]')) { if (mafia && mafia.phase === 'day' && !mafia.players[0].alive) { clearMafiaTimer(); mafiaCastVotes(null); } return; }
    if (e.target.closest('[data-mafia-next]')) { if (mafia && mafia.phase === 'dayResult') { mafia.day += 1; mafiaNight(); } return; }
    if (e.target.closest('[data-mafia-new]')) { gamesScreen = 'mafia'; newMafia(); clearMafiaTimer(); renderMafia(); return; }
    const pick = e.target.closest('[data-mf-pick]');
    if (pick) { mafiaPick(pick.dataset.mfPick); return; }
  });

  // chat overlay
  $('#chat-back').addEventListener('click', closeChat);
  $('#chat-form').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#chat-input');
    const text = input.value.trim();
    if (!text || !chatWith) return;
    const id = chatWith;
    const p = profileById(id);
    if (p && p.online) {
      input.value = '';
      sendOnlineMessage(p.uid, { text });
      return;
    }
    if (p && p.isUser) {
      sendRealMessage(p.phone, { text });
      input.value = '';
      renderMessages();
      renderChats();
      return;
    }
    state.chats[id].push({ from: 'me', text, ts: Date.now() });
    saveState();
    input.value = '';
    renderMessages();
    scheduleReply(id, text);
  });

  // voice messages
  $('#chat-mic').addEventListener('click', startRecording);
  $('#rec-cancel').addEventListener('click', () => finishRecording(true));
  $('#rec-send').addEventListener('click', () => finishRecording(false));
  $('#chat-messages').addEventListener('click', e => {
    const btn = e.target.closest('[data-voice-play]');
    if (!btn) return;
    const bubble = btn.closest('.voice-msg');
    const audio = bubble ? bubble.querySelector('audio') : null;
    if (!audio) return;
    if (audio.paused) {
      $$('#chat-messages .voice-msg').forEach(b => {
        if (b === bubble) return;
        const a = b.querySelector('audio');
        if (a && !a.paused) a.pause();
        b.classList.remove('playing');
        const pb = b.querySelector('[data-voice-play]');
        if (pb) pb.innerHTML = PLAY_ICON;
      });
      audio.play().then(() => {
        bubble.classList.add('playing');
        btn.innerHTML = PAUSE_ICON;
      }).catch(() => toast('پخش پیام صوتی ممکن نشد 😕', 'info'));
    } else {
      audio.pause();
      bubble.classList.remove('playing');
      btn.innerHTML = PLAY_ICON;
    }
  });
  $('#chat-messages').addEventListener('ended', e => {
    const bubble = e.target && e.target.closest ? e.target.closest('.voice-msg') : null;
    if (!bubble) return;
    bubble.classList.remove('playing');
    const btn = bubble.querySelector('[data-voice-play]');
    if (btn) btn.innerHTML = PLAY_ICON;
  }, true);

  // voice call
  $('#chat-call').addEventListener('click', startCall);
  $('#call-end').addEventListener('click', () => endCall(false));
  $('#call-mute').addEventListener('click', () => {
    if (!callActive) return;
    callMuted = !callMuted;
    const btn = $('#call-mute');
    btn.classList.toggle('muted', callMuted);
    btn.setAttribute('aria-pressed', String(callMuted));
    btn.setAttribute('aria-label', callMuted ? 'روشن کردن میکروفون' : 'بی‌صدا کردن میکروفون');
    btn.innerHTML = callMuted ? icon('micOff', 22) : icon('mic', 22);
    toast(callMuted ? 'میکروفون بی‌صدا شد 🔇' : 'میکروفون روشن شد 🎙️', 'info');
  });

  // auth
  $('#auth').addEventListener('click', e => {
    const tab = e.target.closest('.auth-tab');
    if (tab) {
      setAuthMode(tab.dataset.auth);
      if (tab.dataset.auth === 'register') $('#reg-phone').value = $('#login-phone').value;
      else $('#login-phone').value = $('#reg-phone').value;
      return;
    }
    const ava = e.target.closest('.ava-opt');
    if (ava) {
      regAvatar = ava.dataset.ava;
      $$('.ava-opt').forEach(b => b.classList.toggle('active', b.dataset.ava === regAvatar));
      return;
    }
    const tag = e.target.closest('.rtag');
    if (tag) {
      const t = tag.dataset.rtag;
      if (regTags.has(t)) regTags.delete(t); else regTags.add(t);
      tag.classList.toggle('active', regTags.has(t));
    }
  });

  $('#auth-login').addEventListener('submit', async e => {
    e.preventDefault();
    if (authBusy) return;
    const phone = normalizePhone($('#login-phone').value);
    if (!isValidPhone(phone)) {
      toast('یه شماره موبایل درست وارد کن؛ مثلاً ۰۹۱۲۳۴۵۶۷۸۹', 'info');
      $('#login-phone').focus();
      return;
    }
    if (Cloud.enabled) {
      const password = $('#login-pass').value;
      if (!password) {
        toast('رمز عبورت رو وارد کن 🙂', 'info');
        $('#login-pass').focus();
        return;
      }
      authBusy = true;
      const btn = e.target.querySelector('.auth-submit');
      if (btn) btn.disabled = true;
      const res = await Cloud.signIn({ phone, password });
      authBusy = false;
      if (btn) btn.disabled = false;
      if (!res.ok) {
        toast(res.error || 'ورود ناموفق بود', 'info');
        return;
      }
      enterCloudAccount(res.profile, phone);
      return;
    }
    const acc = findAccount(phone);
    if (!acc) {
      toast('با این شماره حسابی نیست؛ اول ثبت‌نام کن 🙂', 'info');
      setAuthMode('register');
      $('#reg-phone').value = phone;
      $('#reg-name').focus();
      return;
    }
    enterAccount(acc);
  });

  $('#auth-register').addEventListener('submit', async e => {
    e.preventDefault();
    if (authBusy) return;
    const phone = normalizePhone($('#reg-phone').value);
    const name = $('#reg-name').value.trim();
    const age = parseInt(toEnDigits($('#reg-age').value), 10);
    const city = $('#reg-city').value.trim();
    const bio = $('#reg-bio').value.trim();
    const password = $('#reg-pass').value;
    if (!isValidPhone(phone)) {
      toast('شماره موبایل باید ۱۱ رقم و با ۰۹ شروع بشه', 'info');
      $('#reg-phone').focus();
      return;
    }
    if (Cloud.enabled && password.length < 6) {
      toast('رمز عبور باید حداقل ۶ کاراکتر باشه', 'info');
      $('#reg-pass').focus();
      return;
    }
    const existing = findAccount(phone);
    if (existing && (!Cloud.enabled || existing.cloud)) {
      toast('این شماره قبلاً ثبت شده؛ از تب ورود وارد شو 🙂', 'info');
      setAuthMode('login');
      $('#login-phone').value = phone;
      return;
    }
    if (name.length < 2) {
      toast('اسمت رو کامل‌تر بنویس 🙂', 'info');
      $('#reg-name').focus();
      return;
    }
    if (!Number.isFinite(age) || age < 18 || age > 99) {
      toast('سن باید بین ۱۸ تا ۹۹ باشه', 'info');
      $('#reg-age').focus();
      return;
    }
    if (!city) {
      toast('شهرت رو بنویس 🙂', 'info');
      $('#reg-city').focus();
      return;
    }
    const fields = {
      phone, name,
      age: clamp(age, 18, 99),
      city,
      bio: bio || 'سلام! تازه به عشق ابدی اومدم 👋',
      tags: [...regTags],
      img: regAvatar,
    };
    if (Cloud.enabled) {
      authBusy = true;
      const btn = e.target.querySelector('.auth-submit');
      if (btn) btn.disabled = true;
      const res = await Cloud.signUp({ ...fields, password });
      authBusy = false;
      if (btn) btn.disabled = false;
      if (!res.ok) {
        toast(res.error || 'ثبت‌نام ناموفق بود', 'info');
        return;
      }
      const st = freshState(false);
      st.user = accountToUser(cloudToAccount(res.profile, phone));
      writeState(phone, st);
      enterCloudAccount(res.profile, phone, { isNew: true });
      return;
    }
    const acc = { ...fields, createdAt: Date.now() };
    saveAccounts([...loadAccounts(), acc]);
    const st = freshState(false);
    st.user = accountToUser(acc);
    writeState(phone, st);
    enterAccount(acc, { isNew: true });
  });

  // match modal
  $('#match-chat').addEventListener('click', () => {
    const id = matchTargetId;
    closeLayer($('#match-modal'));
    if (id) openChat(id);
    setTimeout(flushCloudMatches, 400);
  });
  $('#match-keep').addEventListener('click', () => {
    closeLayer($('#match-modal'));
    flushCloudMatches();
  });

  // edit sheet
  $('#edit-cancel').addEventListener('click', () => closeLayer($('#edit-sheet')));
  $('#edit-sheet').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeLayer($('#edit-sheet'));
  });
  $('#edit-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#edit-name').value.trim();
    const age = parseInt($('#edit-age').value, 10);
    const city = $('#edit-city').value.trim();
    const bio = $('#edit-bio').value.trim();
    if (name.length < 2) {
      toast('اسمت رو کامل‌تر بنویس 🙂', 'info');
      $('#edit-name').focus();
      return;
    }
    state.user.name = name;
    state.user.age = Number.isFinite(age) ? clamp(age, 18, 99) : state.user.age;
    state.user.city = city || state.user.city;
    state.user.bio = bio || state.user.bio;
    saveState();
    if (Cloud.enabled && Cloud.myUid) {
      Cloud.updateProfile({ name: state.user.name, age: state.user.age, city: state.user.city, bio: state.user.bio }).catch(() => {});
    }
    const accList = loadAccounts();
    const accSelf = accList.find(a => a.phone === currentPhone);
    if (accSelf) {
      accSelf.name = state.user.name;
      accSelf.age = state.user.age;
      accSelf.city = state.user.city;
      accSelf.bio = state.user.bio;
      saveAccounts(accList);
    }
    closeLayer($('#edit-sheet'));
    renderProfile();
    toast('پروفایلت با موفقیت ذخیره شد ✓', 'ok');
  });

  // confirm modal
  $('#confirm-cancel').addEventListener('click', () => closeLayer($('#confirm-modal')));
  $('#confirm-ok').addEventListener('click', () => {
    closeLayer($('#confirm-modal'));
    const cb = confirmCb;
    confirmCb = null;
    if (cb) cb();
  });

  // welcome
  $('#welcome-start').addEventListener('click', () => {
    state.seenWelcome = true;
    saveState();
    $('#welcome').classList.remove('open');
    flushCloudMatches();
  });

  // keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (callActive) return endCall(false);
      if (rec) return finishRecording(true);
      if ($('#edit-sheet').classList.contains('open')) return closeLayer($('#edit-sheet'));
      if ($('#explore-sheet').classList.contains('open')) return closeLayer($('#explore-sheet'));
      if ($('#confirm-modal').classList.contains('open')) return closeLayer($('#confirm-modal'));
      if ($('#match-modal').classList.contains('open')) { closeLayer($('#match-modal')); return flushCloudMatches(); }
      if ($('#games-view').classList.contains('open')) {
        if (gamesScreen === 'home' || !gamesScreen) closeGames(); else goGamesHome();
        return;
      }
      if ($('#chat-view').classList.contains('open')) return closeChat();
      return;
    }
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    if (currentTab !== 'discover') return;
    if ($('#chat-view').classList.contains('open') || $('#games-view').classList.contains('open') || $('#welcome').classList.contains('open') || anyLayerOpen()) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); triggerAction('like'); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); triggerAction('pass'); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); triggerAction('super'); }
  });

  /* ---------------- PWA ---------------- */
  let deferredInstall = null;
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent || '');

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstall = e;
    if (currentTab === 'profile' && currentPhone) renderProfile();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstall = null;
    if (currentTab === 'profile' && currentPhone) renderProfile();
    toast('عشق ابدی روی گوشی‌ت نصب شد 💞', 'ok');
  });

  function installApp() {
    if (isStandalone()) {
      toast('برنامه از قبل روی گوشی‌ت نصبه ✓', 'ok');
      return;
    }
    if (deferredInstall) {
      const ev = deferredInstall;
      deferredInstall = null;
      ev.prompt();
      ev.userChoice.then(res => {
        if (res && res.outcome === 'accepted') toast('در حال نصب عشق ابدی… 💞', 'ok');
        else deferredInstall = ev;
      }).catch(() => {});
      return;
    }
    if (isIOS()) toast('در سافاری روی دکمهٔ اشتراک‌گذاری (Share) بزن و «افزودن به صفحهٔ اصلی» رو انتخاب کن 💞', 'info');
    else toast('از منوی مرورگر گزینهٔ «نصب برنامه» یا «افزودن به صفحهٔ اصلی» رو انتخاب کن 💞', 'info');
  }

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  /* ---------------- init ---------------- */
  function applyModeNotes() {
    if (!Cloud.enabled) return;
    const authNote = $('#auth-note');
    if (authNote) authNote.textContent = '🌐 حالت آنلاین — حساب و گفتگوهات روی سرور ذخیره می‌شه و از هر دستگاه وارد می‌شی.';
    const welcomeNote = $('#welcome-note');
    if (welcomeNote) welcomeNote.textContent = 'نسخهٔ آنلاین • داده‌ها روی سرور ذخیره می‌شه';
    const bpNote = $('#bp-note');
    if (bpNote) bpNote.textContent = 'نسخهٔ آنلاین — برای ورود به حساب به اینترنت نیاز داری.';
    const authSub = $('.auth-sub');
    if (authSub) authSub.textContent = 'با شماره‌ت ثبت‌نام کن یا با رمزت وارد حسابت شو';
  }

  buildAuthOptions();
  applyModeNotes();
  renderAll();
  switchTab('discover');

  (async () => {
    if (Cloud.enabled) {
      let restored = null;
      try { restored = await Cloud.restore(); } catch { restored = null; }
      if (restored && restored.profile) {
        enterCloudAccount(restored.profile, restored.phone || Cloud.myPhone, { silent: true });
        return;
      }
      openAuth('login');
      return;
    }
    const savedPhone = (() => { try { return localStorage.getItem(SESSION_KEY); } catch { return null; } })();
    const savedAcc = savedPhone ? findAccount(savedPhone) : null;
    if (savedAcc) enterAccount(savedAcc, { silent: true });
    else openAuth('login');
  })();
})();
