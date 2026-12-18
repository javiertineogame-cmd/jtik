import { useState } from 'react'
import './App.css'

const videos = [
  { id: 1, title: 'Momento urbano', creator: '@sofia', views: '2.4M', likes: '184K', status: 'Publicado', color: '#b8e6dd' },
  { id: 2, title: 'Receta express', creator: '@chefleo', views: '980K', likes: '76K', status: 'Publicado', color: '#f3d5b8' },
  { id: 3, title: 'Setup nocturno', creator: '@pixelmax', views: '642K', likes: '51K', status: 'Revision', color: '#c8c5ef' },
]

function Icon({ name }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    video: <><rect x="3" y="5" width="18" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    coin: <><circle cx="12" cy="12" r="9"/><path d="M15 8.5c-.7-.5-1.7-.8-3-.8-1.7 0-3 .8-3 2s1 1.7 3 2.1 3 1.1 3 2.2-1.3 2-3 2c-1.3 0-2.5-.4-3.3-1"/><path d="M12 6v12"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-7"/></>,
  }
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [coins, setCoins] = useState(1000000)
  const [active, setActive] = useState('Resumen')

  const nav = [
    ['Resumen', 'grid'],
    ['Videos', 'video'],
    ['Creadores', 'users'],
    ['Monedas demo', 'coin'],
    ['Estadisticas', 'chart'],
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">J</div>
          <span>JTIK</span>
        </div>
        <nav>
          {nav.map(([label, icon]) => (
            <button className={active === label ? 'nav-item active' : 'nav-item'} key={label} onClick={() => setActive(label)}>
              <Icon name={icon} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="profile">
          <div className="avatar">JT</div>
          <div><strong>Admin JTIK</strong><small>Super administrador</small></div>
        </div>
      </aside>

      <main>
        <header>
          <div>
            <p className="eyebrow">Panel administrativo</p>
            <h1>{active}</h1>
          </div>
          <button className="coin-button" onClick={() => setCoins((value) => value + 10000)}>
            <Icon name="coin" />
            <span>{coins.toLocaleString('es-ES')} monedas demo</span>
          </button>
        </header>

        <section className="stats-grid">
          <article className="stat-card">
            <div className="stat-icon purple"><Icon name="users" /></div>
            <div><span>Usuarios activos</span><strong>48.2K</strong><small>+12.5% este mes</small></div>
          </article>
          <article className="stat-card">
            <div className="stat-icon cyan"><Icon name="grid" /></div>
            <div><span>Capacidad configurada</span><strong>60 servidores</strong><small>100 usuarios por servidor · 6K total</small></div>
          </article>
          <article className="stat-card">
            <div className="stat-icon pink"><Icon name="video" /></div>
            <div><span>Videos publicados</span><strong>12.8K</strong><small>+8.2% este mes</small></div>
          </article>
          <article className="stat-card">
            <div className="stat-icon green"><Icon name="chart" /></div>
            <div><span>Visualizaciones</span><strong>3.6M</strong><small>+18.7% este mes</small></div>
          </article>
        </section>

        <section className="content-grid">
          <article className="panel activity-panel">
            <div className="panel-header">
              <div><p className="eyebrow">Ultimos 7 dias</p><h2>Actividad</h2></div>
              <button className="period">Semanal <span>⌄</span></button>
            </div>
            <div className="chart">
              {[42, 58, 46, 76, 62, 88, 72].map((height, index) => (
                <div className="bar-wrap" key={index}>
                  <div className="bar" style={{ height: `${height}%` }} />
                  <span>{['L', 'M', 'X', 'J', 'V', 'S', 'D'][index]}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="panel top-panel">
            <div className="panel-header">
              <div><p className="eyebrow">Esta semana</p><h2>Creadores top</h2></div>
            </div>
            {[
              ['@sofia', '980K', 'S'],
              ['@chefleo', '742K', 'C'],
              ['@pixelmax', '620K', 'P'],
            ].map(([name, value, initial], index) => (
              <div className="creator-row" key={name}>
                <span className="rank">0{index + 1}</span>
                <div className="creator-avatar">{initial}</div>
                <div className="creator-name"><strong>{name}</strong><small>{value} seguidores</small></div>
              </div>
            ))}
          </article>
        </section>

        <section className="panel table-panel">
          <div className="panel-header">
            <div><p className="eyebrow">Contenido</p><h2>Videos recientes</h2></div>
            <button className="view-button">Ver todos</button>
          </div>
          <div className="video-table">
            {videos.map((video) => (
              <div className="video-row" key={video.id}>
                <div className="thumbnail" style={{ background: video.color }}><span>JT</span></div>
                <div className="video-info"><strong>{video.title}</strong><small>{video.creator}</small></div>
                <div className="metric"><strong>{video.views}</strong><small>visualizaciones</small></div>
                <div className="metric"><strong>{video.likes}</strong><small>me gusta</small></div>
                <span className={video.status === 'Publicado' ? 'status published' : 'status review'}>{video.status}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
