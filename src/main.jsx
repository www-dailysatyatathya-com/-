import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search, Menu, X, UserRound, CalendarDays, Clock3,
  ChevronRight, Radio, Play, MessageCircle, Send,
  ImagePlus, LayoutDashboard, Newspaper, Users, Megaphone, Settings,
  LogOut, Plus, Upload, Edit3, Trash2, Eye, Bell, ChevronLeft, Bot, RefreshCw
} from 'lucide-react';
import './styles.css';

const image = (id, w = 900, h = 600) => {
  const colors = ['#315b78','#b44d3e','#6d7d55','#7c5a72','#b58a46','#42606f'];
  const index = Math.abs([...id].reduce((sum, char) => sum + char.charCodeAt(0), 0)) % colors.length;
  const color = colors[index];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="#172033"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <circle cx="${w*.78}" cy="${h*.25}" r="${h*.16}" fill="#fff" opacity=".12"/>
    <path d="M0 ${h*.78}L${w*.24} ${h*.38}L${w*.43} ${h*.64}L${w*.68} ${h*.28}L${w} ${h*.68}V${h}H0Z" fill="#fff" opacity=".16"/>
    <rect x="${w*.08}" y="${h*.12}" width="${w*.26}" height="${h*.035}" rx="8" fill="#fff" opacity=".7"/>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const stories = [
  { id: 1, cat: 'রাজনীতি', time: '১২ মিনিট আগে', title: 'নতুন অর্থবছরের বাজেটে যুগান্তকারী ঘোষণা—কর্পোরেট ট্যাক্সে বিশেষ ছাড়', image: image('photo-1529107386315-e1a2ed48a620') },
  { id: 2, cat: 'সারাদেশ', time: '১৮ মিনিট আগে', title: 'বন্যা পরিস্থিতিতে ১২ জেলা বিপর্যস্ত: সেনাবাহিনীর বিশেষ উদ্ধার অভিযান', image: image('photo-1547683905-f686c993aae5') },
  { id: 3, cat: 'আন্তর্জাতিক', time: '২৬ মিনিট আগে', title: 'বিশ্ববাজারে জ্বালানি তেলের দাম কমলো, স্বস্তিতে এশীয় দেশগুলো', image: image('photo-1473448912268-2022ce9509d8') },
  { id: 4, cat: 'খেলাধুলা', time: '৩২ মিনিট আগে', title: 'সাকিবের অলরাউন্ড নৈপুণ্যে বড় জয়: সিরিজের সমীকরণ রোমাঞ্চকর', image: image('photo-1531415074968-036ba1b575da') },
  { id: 5, cat: 'বাণিজ্য', time: '৪৮ মিনিট আগে', title: 'পুঁজিবাজারে বড় উত্থান: সূচক ইতিহাসের এক নতুন উঁচুতে', image: image('photo-1611974789855-9c2a0a7236a3') },
  { id: 6, cat: 'শিক্ষা', time: '১ ঘণ্টা আগে', title: 'সারাদেশে ২৭ হাজার শিক্ষার্থীর জন্য বিশেষ বৃত্তি ঘোষণা', image: image('photo-1523050854058-8df90110c9f1') },
];

const navItems = ['প্রচ্ছদ', 'সারাদেশ', 'রাজনীতি', 'আন্তর্জাতিক', 'খেলা', 'বিনোদন', 'বাণিজ্য', 'কৃষি', 'গ্রামগঞ্জ', 'শিক্ষা', 'লাইভ টিভি'];

function Brand({ compact = false }) {
  return (
    <div className={`brand ${compact ? 'brand--compact' : ''}`}>
      <img className="brand-logo" src="/daily-satya-logo.png" alt="দৈনিক সত্য তথ্য" />
    </div>
  );
}

function Header({ onAdmin, onTalk }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="date-line"><CalendarDays size={15} /> শুক্রবার, ২৫ ডিসেম্বর ২০২৬</div>
          <div className="top-actions">
            <button onClick={onTalk} className="talk-link"><Radio size={15} /> লাইভ টক শো</button>
            <button onClick={onAdmin}><UserRound size={15} /> অ্যাডমিন লগইন</button>
            <div className="socials"><span>f</span><span>▶</span></div>
          </div>
        </div>
      </div>
      <header className="main-header">
        <div className="container header-inner">
          <button className="icon-btn menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="মেনু">
            {menuOpen ? <X /> : <Menu />}
          </button>
          <Brand />
          <div className="header-ad">
            <div className="ad-badge">বিজ্ঞাপন</div>
            <strong>আপনার ব্যবসা এখন সবার সামনে</strong>
            <span>বিশ্বাসের সঙ্গে আপনার ব্র্যান্ডকে পৌঁছে দিন লক্ষ পাঠকের কাছে</span>
          </div>
          <button className="icon-btn search-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="খুঁজুন">
            {searchOpen ? <X /> : <Search />}
          </button>
        </div>
        {searchOpen && (
          <div className="container search-panel">
            <Search size={18} />
            <input autoFocus placeholder="সংবাদ খুঁজুন..." />
            <button>খুঁজুন</button>
          </div>
        )}
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <div className="container nav-inner">
            {navItems.map((item, i) => <button className={i === 0 ? 'active' : ''} key={item}>{item}</button>)}
          </div>
        </nav>
      </header>
    </>
  );
}

function BreakingNews({ news }) {
  const headline = news[0]?.title || 'প্রধানমন্ত্রীর ঘোষণায় নতুন শিক্ষা নীতিতে যুগান্তকারী পরিবর্তন আসছে';
  return (
    <div className="breaking">
      <div className="container breaking-inner">
        <div className="breaking-label"><img src="/daily-satya-logo.png" alt="" /> ব্রেকিং নিউজ</div>
        <div className="breaking-ticker">
          <div className="breaking-track">
            <span>{headline}</span>
            <span aria-hidden="true">{headline}</span>
          </div>
        </div>
        <Clock3 size={15} />
      </div>
    </div>
  );
}

function LeadGrid({ news }) {
  const lead = news[0] || stories[0];
  const sideStories = news.slice(1, 3);
  const latestStories = news.slice(0, 5);
  return (
    <main className="container lead-grid">
      <article className="lead-card">
        <img src={lead.image} alt="" />
        <img className="story-watermark" src="/daily-satya-logo.png" alt="" />
        <div className="lead-overlay">
          <span className="category">বিশেষ সংবাদ</span>
          <h1>{lead.title}</h1>
          <p>{lead.summary || 'সর্বশেষ সংবাদ ও বিস্তারিত জানতে পড়ুন দৈনিক সত্য তথ্য।'}</p>
          <div className="meta"><Clock3 size={14} /> {lead.time}</div>
          {lead.source_url && <a className="story-source lead-source" href={lead.source_url} target="_blank" rel="noreferrer">উৎস: {lead.cat}</a>}
        </div>
      </article>
      <div className="side-stack">
        {sideStories.map((story) => (
          <article className="side-card" key={story.id}>
            <img src={story.image} alt="" />
            <img className="story-watermark" src="/daily-satya-logo.png" alt="" />
            <div className="side-overlay">
              <span>{story.cat}</span>
              <h3>{story.title}</h3>
            </div>
          </article>
        ))}
      </div>
      <aside className="latest-panel">
        <div className="panel-head"><h2>সর্বশেষ</h2><ChevronRight /></div>
        {latestStories.map((story, i) => (
          <article className="latest-item" key={story.id}>
            <b>{String(i + 1).padStart(2, '0')}</b>
            <img className="latest-logo" src="/daily-satya-logo.png" alt="" />
            <div><h4>{story.title}</h4><span>{story.time}</span></div>
          </article>
        ))}
      </aside>
    </main>
  );
}

function AdStrip({ text = 'আপনার ব্র্যান্ড এখানে' }) {
  return <div className="ad-strip container"><div className="ad-badge">বিজ্ঞাপন</div><strong>{text}</strong><span>সরাসরি পোর্টালের পাঠকের কাছে পৌঁছে দিন</span></div>;
}

function NewsSection({ news }) {
  return (
    <section className="container news-section">
      <div className="section-head"><div><span className="red-line" /><h2>দেশের সংবাদ</h2></div><button>সব খবর <ChevronRight size={16} /></button></div>
      <div className="news-layout">
        <div className="news-grid">
          {news.slice(1, 7).map((story) => (
            <article className="news-card" key={story.id}>
              <div className="news-img"><img src={story.image} alt="" /><img className="story-watermark" src="/daily-satya-logo.png" alt="" /><span>{story.cat}</span></div>
              <h3>{story.title}</h3>
              <div className="meta"><Clock3 size={13} /> {story.time}</div>
              {story.source_url && <a className="story-source" href={story.source_url} target="_blank" rel="noreferrer">মূল উৎস: {story.cat}</a>}
            </article>
          ))}
        </div>
        <aside className="side-rail">
          <AdStrip text="গরমে ঠান্ডা লাল সবুজ" />
          <div className="popular">
            <div className="panel-head"><h2>সর্বাধিক পঠিত</h2></div>
            {news.slice(2, 6).map((story, i) => (
              <article className="popular-item" key={story.id}>
                <b>{i + 1}</b><div className="popular-thumb"><img src={story.image} alt="" /><img className="story-watermark" src="/daily-satya-logo.png" alt="" /></div>
                <h4>{story.title}</h4>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

function BroadcastStudio({ onJoin }) {
  const [activeRoom, setActiveRoom] = useState(null);
  const [watchSession, setWatchSession] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    const loadRoom = async () => {
      try {
        const response = await fetch('/api/live');
        if (!response.ok) throw new Error('লাইভ তথ্য লোড করা যায়নি');
        const result = await response.json();
        if (active) setActiveRoom(result.room);
      } catch {
        if (active) setActiveRoom(null);
      }
    };
    loadRoom();
    const timer = setInterval(loadRoom, 30000);
    return () => { active = false; clearInterval(timer); };
  }, []);
  const watchLive = async () => {
    setError('');
    try {
      const response = await fetch('/api/live/watch', { method: 'POST' });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'লাইভে সংযোগ করা যায়নি');
      setWatchSession(result.session);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'লাইভে সংযোগ করা যায়নি');
    }
  };
  return (
    <section className="studio-section">
      <div className="container">
        <div className="studio-heading">
          <div><span className="live-dot" /> লাইভ স্টুডিও</div>
          <button onClick={onJoin}><MessageCircle size={16} /> টক শোতে যোগ দিন</button>
        </div>
        <div className="studio-frame">
          <div className="studio-bg">
            <div className="studio-lights"><i /><i /><i /></div>
            <div className="studio-screen"><Brand compact /><span>সন্ধ্যার সংক্ষিপ্ত খবর</span></div>
            <div className="anchor">
              <div className="anchor-hair" />
              <div className="anchor-head"><span /></div>
              <div className="anchor-neck" />
              <div className="anchor-body"><div className="microphone" /></div>
            </div>
            <div className="desk" />
          </div>
          <div className="broadcast-bar">
            <div><span className={activeRoom ? 'live-pill' : 'offline-pill'}>{activeRoom ? 'LIVE' : 'OFFLINE'}</span><b>{activeRoom?.title || 'এখন সরাসরি সম্প্রচার নেই'}</b></div>
            {activeRoom && <button className="studio-watch" onClick={watchLive}><Play size={15} fill="currentColor"/>লাইভ দেখুন</button>}
          </div>
        </div>
        {error && <p className="form-error studio-error">{error}</p>}
        {watchSession && <LiveRoom session={watchSession} viewer onLeave={() => setWatchSession(null)} />}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-about">
          <Brand compact />
          <p>দেশ, সমাজ ও জনগণের স্বার্থে সত্য সংবাদ পরিবেশনের বিশ্বস্ত অনলাইন নিউজ পোর্টাল।</p>
        </div>
        <div>
          <h3>যোগাযোগ</h3>
          <p><b>নির্বাহী সম্পাদক:</b> সেলিম রেজা বাবু</p>
          <p><b>ব্যবস্থাপনা সম্পাদক:</b> মোঃ বাবু হাসান</p>
          <p><b>প্রচার ও প্রকাশনা:</b> মান্নাফি রেজা হেনরি</p>
        </div>
        <div>
          <h3>প্রতিষ্ঠানিক</h3>
          <p>অফিস: <b>+৮৮০ ৯৬ ১১ ৪৩৬০২৪</b></p>
          <p>ইমেইল: <b>info@dailysatyatathya.com</b></p>
          <p>ওয়েব: <b>dailysatyatathya.com</b></p>
        </div>
      </div>
      <div className="copyright"><div className="container">© ২০২৬ দৈনিক সত্য তথ্য। সর্বস্বত্ব সংরক্ষিত।</div></div>
    </footer>
  );
}

function AdminPanel({ onClose }) {
  const [tab, setTab] = useState('dashboard');
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [adminToken, setAdminToken] = useState('');
  const [authError, setAuthError] = useState('');
  const login = async () => {
    setAuthError('');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'লগইন করা যায়নি');
      setAdminToken(password);
      setLoggedIn(true);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'সার্ভারের সঙ্গে যোগাযোগ করা যায়নি');
    }
  };
  if (!loggedIn) return (
    <div className="modal-backdrop">
      <div className="login-modal">
        <button className="modal-close" onClick={onClose}><X /></button>
        <Brand />
        <h2>অ্যাডমিন লগইন</h2>
        <label>অ্যাডমিন টোকেন</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Cloudflare ADMIN_TOKEN" />
        {authError && <p className="form-error">{authError}</p>}
        <button className="primary-btn" onClick={login}>লগইন করুন</button>
      </div>
    </div>
  );
  const menu = [
    ['dashboard','ড্যাশবোর্ড',LayoutDashboard], ['news','সংবাদ ব্যবস্থাপনা',Newspaper],
    ['ads','বিজ্ঞাপন',Megaphone], ['talk','লাইভ টক শো',Users], ['automation','AI অটোমেশন',Bot], ['settings','সেটিংস',Settings]
  ];
  return (
    <div className="modal-backdrop admin-backdrop">
      <div className="admin-shell">
        <aside className="admin-sidebar">
          <Brand compact />
          <nav>{menu.map(([id,label,Icon]) => <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}><Icon size={18}/>{label}</button>)}</nav>
          <button className="logout" onClick={() => { setAdminToken(''); onClose(); }}><LogOut size={18}/>লগআউট</button>
        </aside>
        <main className="admin-main">
          <header><div><b>{menu.find(x => x[0] === tab)?.[1]}</b><span>স্বাগতম, অ্যাডমিন</span></div><Bell size={20}/></header>
          {tab === 'dashboard' && <div className="admin-content">
            <div className="stats"><article><span>আজকের সংবাদ</span><strong>৪২</strong><small>+১২%</small></article><article><span>মোট পাঠক</span><strong>৩২.৮K</strong><small>আজ</small></article><article><span>লাইভ ভিউয়ার</span><strong>১,২৪৫</strong><small>LIVE</small></article></div>
            <div className="admin-card"><div className="card-title"><h3>সাম্প্রতিক সংবাদ</h3><button onClick={() => setTab('news')}><Plus size={16}/>নতুন সংবাদ</button></div>
              {stories.slice(0,4).map(s => <div className="table-row" key={s.id}><div className="admin-thumb"><img src={s.image} alt=""/><img className="story-watermark" src="/daily-satya-logo.png" alt=""/></div><div><b>{s.title}</b><span>{s.cat} • {s.time}</span></div><Eye size={17}/><Edit3 size={17}/><Trash2 size={17}/></div>)}
            </div>
          </div>}
          {tab === 'news' && <NewsEditor />}
          {tab === 'ads' && <AdsEditor />}
          {tab === 'talk' && <TalkEditor token={adminToken} />}
          {tab === 'automation' && <AutomationsPanel token={adminToken} />}
          {tab === 'settings' && <div className="admin-card"><h3>সাইট সেটিংস</h3><label>সাইট নাম</label><input defaultValue="দৈনিক সত্য তথ্য"/><label>ওয়েবসাইট</label><input defaultValue="dailysatyatathya.com"/><button className="primary-btn">পরিবর্তন সংরক্ষণ</button></div>}
        </main>
        <button className="modal-close admin-close" onClick={onClose}><X /></button>
      </div>
    </div>
  );
}

async function adminRequest(path, token, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      authorization: `Bearer ${token}`,
      ...(options.body ? { 'content-type': 'application/json' } : {}),
      ...options.headers,
    },
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || `Request failed (${response.status})`);
  return result;
}

function AutomationsPanel({ token }) {
  const [data, setData] = useState({ sources: [], runs: [], programs: [] });
  const [sourceName, setSourceName] = useState('');
  const [feedUrl, setFeedUrl] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const refresh = async () => {
    setError('');
    try {
      setData(await adminRequest('/api/admin/automation', token));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'অটোমেশন তথ্য লোড করা যায়নি');
    }
  };
  useEffect(() => { refresh(); }, [token]);
  const addSource = async (event) => {
    event.preventDefault();
    setBusy(true); setError(''); setNotice('');
    try {
      await adminRequest('/api/admin/sources', token, {
        method: 'POST',
        body: JSON.stringify({ name: sourceName, feedUrl }),
      });
      setSourceName(''); setFeedUrl(''); setNotice('সরকারি RSS উৎস যোগ হয়েছে');
      await refresh();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'উৎস যোগ করা যায়নি');
    } finally {
      setBusy(false);
    }
  };
  const runNow = async () => {
    setBusy(true); setError(''); setNotice('');
    try {
      const result = await adminRequest('/api/admin/run-news', token, { method: 'POST' });
      setNotice(`${result.created}টি নতুন সংবাদ প্রকাশিত হয়েছে`);
      await refresh();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'সংবাদ আপডেট চালানো যায়নি');
    } finally {
      setBusy(false);
    }
  };
  const removeSource = async (sourceId) => {
    setError(''); setNotice('');
    try {
      await adminRequest(`/api/admin/sources/${sourceId}`, token, { method: 'DELETE' });
      setNotice('উৎসটি সরানো হয়েছে');
      await refresh();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'উৎস সরানো যায়নি');
    }
  };
  return (
    <div className="automation-content">
      <div className="automation-schedules">
        <article><Bot/><b>সংবাদ আপডেট</b><span>প্রতি ১০ মিনিটে</span></article>
        <article><Radio/><b>নিউজ বুলেটিন</b><span>প্রতি ঘণ্টায় · ৪০ মিনিট</span></article>
        <article><Newspaper/><b>বিশেষ প্রতিবেদন</b><span>প্রতি ২ ঘণ্টায় · ১০ মিনিট</span></article>
      </div>
      <div className="admin-card editor-card">
        <div className="card-title"><h3>সরকারি RSS উৎস</h3><button onClick={runNow} disabled={busy}><RefreshCw size={15}/>এখনই আপডেট</button></div>
        <p className="automation-hint">নিরাপদ স্বয়ংক্রিয় প্রকাশের জন্য শুধু HTTPS `.gov.bd` RSS/Atom ফিড যোগ করা যাবে। Gemini কেবল উৎসের দেওয়া তথ্য থেকে শিরোনাম ও সারাংশ তৈরি করবে এবং মূল উৎসের লিংক সংরক্ষণ করবে।</p>
        <form onSubmit={addSource} className="feed-form">
          <label>উৎসের নাম</label><input required maxLength="100" value={sourceName} onChange={e => setSourceName(e.target.value)} placeholder="যেমন: মন্ত্রণালয়ের সংবাদ বিজ্ঞপ্তি"/>
          <label>RSS/Atom ফিড URL</label><input required type="url" value={feedUrl} onChange={e => setFeedUrl(e.target.value)} placeholder="https://example.gov.bd/feed.xml"/>
          <button className="primary-btn" disabled={busy}><Plus size={16}/>উৎস যোগ করুন</button>
        </form>
        {error && <p className="form-error">{error}</p>}
        {notice && <p className="form-success">{notice}</p>}
        <div className="automation-list">
          {data.sources.length ? data.sources.map(source => (
            <div className="automation-row" key={source.id}><div><b>{source.name}</b><span>{source.feed_url}</span></div><button onClick={() => removeSource(source.id)} aria-label="উৎস সরান"><Trash2 size={17}/></button></div>
          )) : <p className="automation-hint">কোনো ফিড যোগ করা হয়নি।</p>}
        </div>
      </div>
      <div className="admin-card editor-card">
        <div className="card-title"><h3>সাম্প্রতিক অটোমেশন</h3><button onClick={refresh}><RefreshCw size={15}/>রিফ্রেশ</button></div>
        {data.runs.map(run => <div className="automation-row" key={run.id}><div><b>{run.task}</b><span>{run.status} · {run.items_created}টি · {run.message || run.started_at}</span></div></div>)}
        {!data.runs.length && <p className="automation-hint">এখনো কোনো অটোমেশন রান হয়নি।</p>}
        {data.programs.map(program => <div className="automation-row" key={program.id}><div><b>{program.title}</b><span>{program.program_type} · {program.duration_minutes} মিনিটের স্ক্রিপ্ট</span></div></div>)}
        <p className="automation-hint">বুলেটিনের স্ক্রিপ্ট তৈরি হবে; AI ভিডিও উপস্থাপকের জন্য আলাদা সেবা যুক্ত করতে হবে।</p>
      </div>
    </div>
  );
}

function NewsEditor() {
  return <div className="admin-card editor-card"><div className="card-title"><h3>নতুন সংবাদ তৈরি</h3></div><label>সংবাদ শিরোনাম</label><input placeholder="শিরোনাম লিখুন"/><label>ক্যাটাগরি</label><select><option>রাজনীতি</option><option>সারাদেশ</option><option>আন্তর্জাতিক</option></select><label>সংবাদ বিবরণ</label><textarea placeholder="সংবাদ বিস্তারিত লিখুন..."/><div className="upload-row"><button><ImagePlus size={18}/>ছবি নির্বাচন</button><button><Upload size={18}/>ভিডিও নির্বাচন</button></div><button className="primary-btn"><Send size={16}/>প্রকাশ করুন</button></div>;
}
function AdsEditor() {
  return <div className="admin-card editor-card"><div className="card-title"><h3>বিজ্ঞাপন স্লট</h3></div><label>বিজ্ঞাপন স্থান</label><select><option>হোমপেজ—উপরে</option><option>পেজ—ডান পাশে</option><option>পেজ—নিচে</option><option>ব্রেকিং নিউজ বার</option></select><label>বিজ্ঞাপনের ছবি</label><div className="drop-zone"><Upload size={30}/><b>ছবি আপলোড করুন</b><span>PNG, JPG সর্বোচ্চ 5MB</span></div><button className="primary-btn">বিজ্ঞাপন সক্রিয় করুন</button></div>;
}
function TalkEditor({ token }) {
  const [title, setTitle] = useState('আজকের বিশেষ আলোচনা');
  const [hostName, setHostName] = useState('');
  const [live, setLive] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const startLive = async (event) => {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      const result = await adminRequest('/api/admin/rooms', token, {
        method: 'POST',
        body: JSON.stringify({ title, hostName }),
      });
      setLive(result);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'লাইভ রুম তৈরি করা যায়নি');
    } finally {
      setBusy(false);
    }
  };
  const endLive = async () => {
    if (!live) return;
    setBusy(true); setError('');
    try {
      await adminRequest(`/api/admin/rooms/${live.room.id}/end`, token, { method: 'POST' });
      setLive(null);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'লাইভ শেষ করা যায়নি');
    } finally {
      setBusy(false);
    }
  };
  if (live) return (
    <div className="admin-card editor-card">
      <div className="card-title"><h3>{live.room.title}</h3><span className="live-pill">LIVE</span></div>
      <p>অতিথিদের এই কোড দিন: <strong className="invite-code">{live.room.inviteCode}</strong></p>
      <p className="automation-hint">আমন্ত্রণ কোড ২ ঘণ্টা পর মেয়াদোত্তীর্ণ হবে। অতিথিদের ব্রাউজারে ক্যামেরা ও মাইক্রোফোন অনুমতি লাগবে।</p>
      <LiveRoom session={live.session} onEnd={endLive} />
      {error && <p className="form-error">{error}</p>}
    </div>
  );
  return (
    <div className="admin-card editor-card">
      <div className="card-title"><h3>লাইভ টক শো তৈরি</h3></div>
      <p className="automation-hint">LiveKit Cloud দিয়ে সরাসরি বহু-অতিথির অডিও/ভিডিও রুম তৈরি হবে। সাইট মালিকের LiveKit credentials Cloudflare-এ যোগ করতে হবে।</p>
      <form onSubmit={startLive}>
        <label>শো-এর শিরোনাম</label><input required maxLength="160" value={title} onChange={e => setTitle(e.target.value)}/>
        <label>উপস্থাপকের নাম</label><input required maxLength="60" value={hostName} onChange={e => setHostName(e.target.value)} placeholder="উপস্থাপকের নাম"/>
        {error && <p className="form-error">{error}</p>}
        <button className="primary-btn" disabled={busy}><Radio size={16}/>লাইভ শুরু করুন</button>
      </form>
    </div>
  );
}

function TalkModal({ onClose }) {
  const [code, setCode] = useState('');
  const [participantName, setParticipantName] = useState('');
  const [session, setSession] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const joinRoom = async (event) => {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/live/join', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ code, participantName }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'রুমে যোগ দেওয়া যায়নি');
      setSession(result.session);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'রুমে যোগ দেওয়া যায়নি');
    } finally {
      setBusy(false);
    }
  };
  if (session) return <LiveRoom session={session} onLeave={onClose} onClose={onClose} />;
  return (
    <div className="modal-backdrop">
      <div className="talk-modal">
        <button className="modal-close" onClick={onClose}><X /></button>
        <div className="talk-host"><Brand compact /></div>
        <span className="talk-live"><i /> লাইভ টক শো</span>
        <h2>আজকের বিশেষ আলোচনা</h2>
        <p>অতিথি হিসেবে অংশ নিতে আপনার আমন্ত্রণ কোড দিন</p>
        <form onSubmit={joinRoom}>
          <input required maxLength="60" value={participantName} onChange={e => setParticipantName(e.target.value)} placeholder="আপনার নাম"/>
          <input required maxLength="12" value={code} onChange={e => setCode(e.target.value.toUpperCase())} placeholder="DST-XXXXXXXX" />
          {error && <p className="form-error">{error}</p>}
          <button className="primary-btn" disabled={busy}><MessageCircle size={16}/>অংশগ্রহণ করুন</button>
        </form>
      </div>
    </div>
  );
}

function LiveTrack({ track, label, muted = false }) {
  const isVideo = track.kind === 'video';
  const container = useRef(null);
  useEffect(() => {
    if (!container.current) return undefined;
    const element = track.attach();
    element.autoplay = true;
    if (isVideo) {
      element.playsInline = true;
      element.className = 'live-video';
    } else {
      element.muted = muted;
    }
    container.current.appendChild(element);
    return () => {
      track.detach(element);
      element.remove();
    };
  }, [track, muted, isVideo]);
  return <div className={isVideo ? 'live-tile' : 'live-audio'}><div ref={container}/>{isVideo && <span>{label}</span>}</div>;
}

function LiveRoom({ session, viewer = false, onLeave, onEnd, onClose }) {
  const [room, setRoom] = useState(null);
  const [localVideo, setLocalVideo] = useState(null);
  const [remoteTracks, setRemoteTracks] = useState([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState('');
  const [micEnabled, setMicEnabled] = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(true);
  useEffect(() => {
    let active = true;
    let localTracks = [];
    let liveRoom;
    const connect = async () => {
      try {
        const { createLocalTracks, Room, RoomEvent, Track } = await import('livekit-client');
        if (!active) return;
        liveRoom = new Room({ adaptiveStream: true, dynacast: true });
        setRoom(liveRoom);
        const onTrackSubscribed = (track, publication, participant) => {
          setRemoteTracks(items => [...items.filter(item => item.track.sid !== track.sid), { track, identity: participant.name || participant.identity }]);
        };
        const onTrackUnsubscribed = track => {
          setRemoteTracks(items => items.filter(item => item.track.sid !== track.sid));
        };
        liveRoom.on(RoomEvent.TrackSubscribed, onTrackSubscribed);
        liveRoom.on(RoomEvent.TrackUnsubscribed, onTrackUnsubscribed);
        liveRoom.on(RoomEvent.Disconnected, () => {
          if (active) {
            setConnected(false);
            setError('সম্প্রচার শেষ হয়েছে বা সংযোগ বিচ্ছিন্ন হয়েছে');
          }
        });
        await liveRoom.connect(session.serverUrl, session.token);
        if (!active) return;
        for (const participant of liveRoom.remoteParticipants.values()) {
          for (const publication of participant.trackPublications.values()) {
            if (publication.track) onTrackSubscribed(publication.track, publication, participant);
          }
        }
        if (!viewer) {
          localTracks = await createLocalTracks({ audio: true, video: true });
          const video = localTracks.find(track => track.kind === Track.Kind.Video);
          if (!active) {
            for (const track of localTracks) track.stop();
            return;
          }
          setLocalVideo(video || null);
          for (const track of localTracks) await liveRoom.localParticipant.publishTrack(track);
        }
        if (active) setConnected(true);
      } catch (connectionError) {
        for (const track of localTracks) track.stop();
        localTracks = [];
        if (active) setError(connectionError instanceof Error ? connectionError.message : 'লাইভে সংযোগ করা যায়নি');
      }
    };
    connect();
    return () => {
      active = false;
      liveRoom?.removeAllListeners();
      for (const track of localTracks) track.stop();
      liveRoom?.disconnect();
    };
  }, [session, viewer]);
  const leave = () => {
    if (onEnd) onEnd();
    else if (onLeave) onLeave();
  };
  const toggleMicrophone = async () => {
    if (!room) return;
    try {
      await room.localParticipant.setMicrophoneEnabled(!micEnabled);
      setMicEnabled(value => !value);
    } catch (deviceError) {
      setError(deviceError instanceof Error ? deviceError.message : 'মাইক্রোফোন পরিবর্তন করা যায়নি');
    }
  };
  const toggleCamera = async () => {
    if (!room) return;
    try {
      await room.localParticipant.setCameraEnabled(!cameraEnabled);
      setCameraEnabled(value => !value);
    } catch (deviceError) {
      setError(deviceError instanceof Error ? deviceError.message : 'ক্যামেরা পরিবর্তন করা যায়নি');
    }
  };
  return (
    <div className="live-room-backdrop">
      <section className="live-room">
        <header><Brand compact/><div><b>{session.title || 'দৈনিক সত্য তথ্য লাইভ'}</b><span>{connected ? 'সংযুক্ত' : 'সংযোগ হচ্ছে…'}</span></div><button onClick={leave} aria-label="লাইভ ছাড়ুন"><X/></button></header>
        {error && <p className="form-error">{error}</p>}
        <div className="live-video-grid">
          {!viewer && localVideo && <LiveTrack track={localVideo} label={`${session.participantName} (আপনি)`} muted/>}
          {remoteTracks.map(item => <LiveTrack key={item.track.sid} track={item.track} label={item.identity}/>)}
          {connected && !localVideo && !remoteTracks.some(item => item.track.kind === 'video') && <p>অন্য অংশগ্রহণকারীর অপেক্ষায়…</p>}
        </div>
        <footer>
          {!viewer && <><button onClick={toggleMicrophone}>{micEnabled ? 'মাইক বন্ধ' : 'মাইক চালু'}</button><button onClick={toggleCamera}>{cameraEnabled ? 'ক্যামেরা বন্ধ' : 'ক্যামেরা চালু'}</button></>}
          <button className="leave-call" onClick={leave}>{onEnd ? 'লাইভ শেষ করুন' : 'রুম ছাড়ুন'}</button>
          {onClose && <button onClick={onClose}>বন্ধ করুন</button>}
        </footer>
      </section>
    </div>
  );
}

function App() {
  const [admin, setAdmin] = useState(false);
  const [talk, setTalk] = useState(false);
  const [news, setNews] = useState(null);
  const [newsApiStatus, setNewsApiStatus] = useState('checking');
  useEffect(() => {
    let active = true;
    const loadNews = async () => {
      try {
        const response = await fetch('/api/news?limit=20');
        if (!response.ok) throw new Error(`News API returned ${response.status}`);
        const result = await response.json();
        if (!Array.isArray(result.items)) throw new Error('News API returned an invalid response');
        const items = result.items;
        if (!active) return;
        const now = Date.now();
        setNews(items.map(item => {
          const ageMinutes = Math.max(1, Math.floor((now - Date.parse(item.published_at)) / 60000));
          return {
            ...item,
            cat: item.source_name,
            time: ageMinutes < 60 ? `${ageMinutes} মিনিট আগে` : `${Math.floor(ageMinutes / 60)} ঘণ্টা আগে`,
            image: image(item.id),
          };
        }));
        setNewsApiStatus(items.length ? 'connected' : 'empty');
      } catch {
        if (active) {
          setNews(null);
          setNewsApiStatus('offline');
        }
      }
    };
    loadNews();
    const timer = setInterval(loadNews, 10 * 60 * 1000);
    return () => { active = false; clearInterval(timer); };
  }, []);
  const visibleNews = news?.length ? news : stories;
  return (
    <>
      <Header onAdmin={() => setAdmin(true)} onTalk={() => setTalk(true)} />
      <BreakingNews news={visibleNews} />
      {newsApiStatus === 'offline' && <div className="container api-status">অটোমেশন API সংযুক্ত নয়—এখানে নমুনা সংবাদ দেখানো হচ্ছে।</div>}
      {newsApiStatus === 'empty' && <div className="container api-status">অটোমেশন API সংযুক্ত, কিন্তু কোনো সংবাদ নেই—এখন নমুনা সংবাদ দেখানো হচ্ছে। অ্যাডমিন থেকে সরকারি ফিড যোগ করুন।</div>}
      <LeadGrid news={visibleNews} />
      <AdStrip />
      <NewsSection news={visibleNews} />
      <BroadcastStudio onJoin={() => setTalk(true)} />
      <Footer />
      {admin && <AdminPanel onClose={() => setAdmin(false)} />}
      {talk && <TalkModal onClose={() => setTalk(false)} />}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
