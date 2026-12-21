import { useMemo, useState } from 'react'
import './App.css'

const Icon = ({ name, size = 20 }) => {
  const paths = {
    home: <><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V21h13V10.5M9 21v-6h6v6"/></>,
    child: <><circle cx="12" cy="7" r="3"/><path d="M5 21c.5-5 3-7.5 7-7.5S18.5 16 19 21"/></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20V7M2 20h21"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l7.8-7.5a5.5 5.5 0 0 0 1-8.9Z"/>,
    check: <path d="m5 12 4 4L19 7"/>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    download: <><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const months = ['0 ay','1 ay','2 ay','3 ay','4 ay','5 ay','6 ay','7 ay','8 ay','9 ay','10 ay','11 ay','12 ay']
const milestones = [
  { title: 'Göğüs, yüz ve sesi takip eder', area: 'Bilişsel', icon: '👀' },
  { title: 'Kendi sesini tekrarlamayı dener', area: 'Dil', icon: '💬' },
  { title: 'Sırtüstü yatarken başını dik tutar', area: 'Kaba motor', icon: '🧸' },
  { title: 'Gülümser ve sosyal yüzleşmelerde tepki verir', area: 'Sosyal-duygusal', icon: '😊' },
]
const activities = [
  { title: 'Yüzüne bakma ve taklit oyunu', desc: 'Mimikleri kopyalayın, gülümseyin ve birlikte ses çıkarın.', time: '5 dk', tag: 'Sosyal' },
  { title: 'Tummy Time – karın üstü zaman', desc: 'Destekli, kısa ve keyifli sürelerle boyun kaslarını destekleyin.', time: '3-5 dk', tag: 'Motor' },
  { title: 'Yavaş şarkı ve sesli konuşma', desc: 'Sizin sesinizi dinlerken onun ses çıkarma denemelerine alan açın.', time: '10 dk', tag: 'Dil' },
]

function App() {
  const [session, setSession] = useState(() => localStorage.getItem('ufaklab_session'))
  const [authMode, setAuthMode] = useState('login')
  const [authError, setAuthError] = useState('')
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', passwordAgain: '' })
  const [activeNav, setActiveNav] = useState('Bugün')
  const [month, setMonth] = useState('3 ay')
  const [checked, setChecked] = useState([true, false, false, false])
  const [done, setDone] = useState([true, false, false])
  const [profileOpen, setProfileOpen] = useState(false)
  const completed = useMemo(() => checked.filter(Boolean).length, [checked])

  const navItems = [['Bugün','home'],['Çocuk gelişimi','child'],['Gelişim raporu','chart'],['Takvim','calendar'],['Sağlık','heart']]

  const updateAuth = (field, value) => {
    setAuthForm(v => ({ ...v, [field]: value }))
    setAuthError('')
  }

  const submitAuth = async (event) => {
    event.preventDefault()
    const email = authForm.email.trim().toLowerCase()
    if (!email || !authForm.password) {
      setAuthError('E-posta ve şifre alanları zorunlu.')
      return
    }
    if (authMode === 'register') {
      if (!authForm.name.trim()) {
        setAuthError('Adınızı ve soyadınızı girin.')
        return
      }
      if (authForm.password.length < 6) {
        setAuthError('Şifreniz en az 6 karakter olmalı.')
        return
      }
      if (authForm.password !== authForm.passwordAgain) {
        setAuthError('Şifreler eşleşmiyor.')
        return
      }
      try {
        const response = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: authForm.name.trim(), email, password: authForm.password }),
        })
        const data = await response.json()
        if (!response.ok) {
          setAuthError(data.error || 'Hesap oluşturulamadı.')
          return
        }
        localStorage.setItem('ufaklab_session', JSON.stringify(data))
        setSession(JSON.stringify(data))
      } catch {
        setAuthError('Sunucuya bağlanılamadı. Lütfen tekrar deneyin.')
      }
      return
    }
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: authForm.password }),
      })
      const data = await response.json()
      if (!response.ok) {
        setAuthError(data.error || 'E-posta adresi veya şifre hatalı.')
        return
      }
      localStorage.setItem('ufaklab_session', JSON.stringify(data))
      setSession(JSON.stringify(data))
    } catch {
      setAuthError('Sunucuya bağlanılamadı. Lütfen tekrar deneyin.')
    }
  }

  const logout = async () => {
    try {
      const saved = JSON.parse(localStorage.getItem('ufaklab_session') || '{}')
      if (saved.token) {
        await fetch('/api/logout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: saved.token }),
        })
      }
    } catch {}
    localStorage.removeItem('ufaklab_session')
    setSession(null)
    setAuthForm({ name: '', email: '', password: '', passwordAgain: '' })
  }

  if (!session) {
    return (
      <main className="auth-page">
        <section className="auth-brand-panel">
          <div className="auth-brand"><div className="brand-mark">ü</div><span>Ufak Adımlar</span></div>
          <div className="auth-illustration" aria-hidden="true">
            <div className="auth-sun">☀</div><div className="auth-leaf auth-leaf-one"/><div className="auth-leaf auth-leaf-two"/>
            <div className="auth-baby"><div className="auth-baby-face">•ᴗ•</div><div className="auth-baby-body"/></div>
          </div>
          <div className="auth-message"><span>0–6 yaş gelişimini birlikte takip edelim</span><h1>Küçük adımlar,<br/>büyük gelişimler.</h1></div>
        </section>
        <section className="auth-form-panel">
          <form className="auth-card" onSubmit={submitAuth}>
            <div className="auth-tabs">
              <button type="button" className={authMode === 'login' ? 'active' : ''} onClick={() => { setAuthMode('login'); setAuthError('') }}>Giriş yap</button>
              <button type="button" className={authMode === 'register' ? 'active' : ''} onClick={() => { setAuthMode('register'); setAuthError('') }}>Kayıt ol</button>
            </div>
            <div className="auth-heading">
              <h2>{authMode === 'login' ? 'Tekrar hoş geldiniz' : 'Hesabınızı oluşturun'}</h2>
              <p>{authMode === 'login' ? 'Çocuğunuzun gelişimini devam ettirmek için giriş yapın.' : 'Ufak Adımlar yolculuğuna aile olarak başlayın.'}</p>
            </div>
            {authMode === 'register' && (
              <label>Ad soyad<input type="text" value={authForm.name} onChange={e => updateAuth('name', e.target.value)} placeholder="Örn. Ayşe Yıldız" autoComplete="name"/></label>
            )}
            <label>E-posta adresi<input type="email" value={authForm.email} onChange={e => updateAuth('email', e.target.value)} placeholder="ornek@mail.com" autoComplete="email"/></label>
            <label>Şifre<input type="password" value={authForm.password} onChange={e => updateAuth('password', e.target.value)} placeholder="En az 6 karakter" autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}/></label>
            {authMode === 'register' && (
              <label>Şifre tekrar<input type="password" value={authForm.passwordAgain} onChange={e => updateAuth('passwordAgain', e.target.value)} placeholder="Şifrenizi tekrar girin" autoComplete="new-password"/></label>
            )}
            {authMode === 'login' && <div className="auth-options"><label className="remember"><input type="checkbox"/> Beni hatırla</label><button type="button" className="forgot">Şifremi unuttum</button></div>}
            {authError && <div className="auth-error" role="alert">{authError}</div>}
            <button className="auth-submit" type="submit">{authMode === 'login' ? 'Giriş yap' : 'Hesap oluştur'} <span>→</span></button>
            <p className="auth-privacy">Devam ederek <button type="button">KVKK</button> ve <button type="button">Gizlilik Politikası</button> metinlerini kabul etmiş olursunuz.</p>
          </form>
        </section>
      </main>
    )
  }

  let parentName = 'Ayşe Yıldız'
  try { parentName = JSON.parse(session).user?.name || parentName } catch {}
  const parentInitials = parentName.split(' ').map(v => v[0]).join('').slice(0,2).toUpperCase()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">ü</div><span>Ufak Adımlar</span></div>
        <nav className="main-nav" aria-label="Ana menü">
          {navItems.map(([label, icon]) => (
            <button key={label} className={activeNav === label ? 'nav-item active' : 'nav-item'} onClick={() => setActiveNav(label)}>
              <Icon name={icon}/><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-profile">
          <div className="mini-avatar">{parentInitials}</div><div><strong>{parentName}</strong><span>Çocuk profilim</span></div><button className="dots" onClick={logout} aria-label="Güvenli çıkış" title="Çıkış yap">↪</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="page-title"><span>Çocuk gelişimi</span><small>{activeNav}</small></div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Bildirimler"><Icon name="bell"/><span className="notification-dot"/></button>
            <button className="child-switch" onClick={() => setProfileOpen(true)}><div className="child-avatar">D</div><div><strong>Deniz</strong><span>3 aylık</span></div><Icon name="chevron" size={16}/></button>
          </div>
        </header>

        <div className="dashboard">
          <section className="hero-card">
            <div><div className="eyebrow"><span className="status-dot"/> BU HAFTA</div><h1>Merhaba {parentName.split(' ')[0]}, Deniz için yeni adımlar!</h1><p>Bugün bebekle birlikte küçük ama anlamlı birkaç etkinlik yapabilirsiniz.</p></div>
            <div className="hero-illustration" aria-hidden="true"><div className="sun">☀</div><div className="leaf leaf-a"/><div className="leaf leaf-b"/><div className="baby"><div className="baby-face">•ᴗ•</div><div className="baby-body"/></div></div>
          </section>

          <div className="section-heading"><div><h2>Bu ayın gelişim basamakları</h2><p>Gözlemlediklerinizi işaretleyin. Bu bir tanı testi değildir.</p></div><select value={month} onChange={e => setMonth(e.target.value)} aria-label="Ay seçimi">{months.map(m => <option key={m}>{m}</option>)}</select></div>

          <div className="milestone-grid">
            {milestones.map((item, index) => (
              <button className={checked[index] ? 'milestone-card checked' : 'milestone-card'} key={item.title} onClick={() => setChecked(v => v.map((x,i) => i === index ? !x : x))}>
                <div className="milestone-icon">{item.icon}</div><div className="milestone-content"><span>{item.area}</span><strong>{item.title}</strong></div><div className="check-circle">{checked[index] && <Icon name="check" size={16}/>}</div>
              </button>
            ))}
          </div>

          <div className="progress-strip"><div className="progress-label"><strong>{completed} / {milestones.length}</strong><span>basamak gözlemlendi</span></div><div className="progress-track"><div style={{width: `${completed / milestones.length * 100}%`}}/></div>{completed === milestones.length && <div className="all-done">✦ Harika ilerleme!</div>}</div>

          <div className="lower-grid">
            <section className="activities-panel">
              <div className="panel-heading"><div><h2>Haftanın etkinlikleri</h2><p>Küçük dokunuşlar, büyük gelişimler</p></div><button onClick={() => setActiveNav('Takvim')}>Takvimde gör <Icon name="chevron" size={15}/></button></div>
              <div className="activity-list">
                {activities.map((item, index) => (
                  <article className={done[index] ? 'activity-item completed' : 'activity-item'} key={item.title}>
                    <button className="activity-check" onClick={() => setDone(v => v.map((x,i) => i === index ? !x : x))} aria-label={`${item.title} tamamlandı olarak işaretle`}>{done[index] && <Icon name="check" size={15}/>}</button>
                    <div className="activity-copy"><div className="activity-meta"><span className={`tag ${item.tag.toLowerCase()}`}>{item.tag}</span><span>{item.time}</span></div><h3>{item.title}</h3><p>{item.desc}</p></div>
                  </article>
                ))}
              </div>
            </section>

            <aside className="side-column">
              <section className="weekly-card">
                <div className="panel-heading"><div><h2>Bu hafta</h2><p>16–22 Haziran</p></div><button className="round-plus" aria-label="Etkinlik ekle"><Icon name="plus" size={18}/></button></div>
                <div className="week-days">{['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map((d,i) => <button className={i === 3 ? 'selected' : ''} key={d}><span>{d}</span><strong>{16+i}</strong>{i < 4 && <i/>}</button>)}</div>
                <div className="appointment"><div className="appointment-icon"><Icon name="calendar" size={18}/></div><div><span>Yaklaşan randevu</span><strong>Çocuk doktoru kontrolü</strong><small>20 Haziran · 14:30</small></div></div>
              </section>
              <section className="report-card"><div className="report-icon"><Icon name="download" size={20}/></div><div><h3>Gelişim raporu</h3><p>Randevunuza götürmek için hazır</p></div><button onClick={() => window.print()}><Icon name="download" size={16}/></button></section>
            </aside>
          </div>
        </div>
      </main>

      {profileOpen && (
        <div className="modal-backdrop" onMouseDown={() => setProfileOpen(false)}><div className="profile-modal" onMouseDown={e => e.stopPropagation()}><button className="modal-close" onClick={() => setProfileOpen(false)}>×</button><div className="profile-modal-avatar">D</div><h2>Deniz Yıldız</h2><p>3 ay 8 gün · Kız</p><div className="profile-fields"><span><small>Doğum tarihi</small><strong>13 Mart 2026</strong></span><span><small>Kilo</small><strong>6.2 kg</strong></span><span><small>Boy</small><strong>62 cm</strong></span></div><button className="primary-button" onClick={() => setProfileOpen(false)}>Profili aç</button></div></div>
      )}
    </div>
  )
}

export default App
