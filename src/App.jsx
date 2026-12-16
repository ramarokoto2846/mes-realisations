import { useEffect, useMemo, useRef, useState } from 'react'

// À renseigner : adresse de votre portfolio une fois déployé sur Netlify
const PORTFOLIO_URL = 'https://VOTRE-PORTFOLIO.netlify.app'
const GITHUB = 'https://github.com/ramarokoto2846'
const EMAIL = 'leondroh.p18@gmail.com'

// Pour chaque projet, ajoutez vos liens : demo: 'https://...', repo: 'https://github.com/...'
const projects = [
  { id: 'pointage', name: 'Gestion du pointage des employés', year: '2025–2026', type: 'Projet de mémoire', mock: 'dash', color: '#f2b01e',
    stack: ['Django', 'React', 'PostgreSQL', 'REST API', 'JWT'],
    summary: 'Application complète pour suivre la présence du personnel.',
    need: 'Une organisation doit suivre le pointage, les absences et les congés de ses employés, par département, et en tirer des rapports.',
    did: ['Analyse des besoins, modélisation UML et conception de la base de données', 'Backend avec Django REST Framework, frontend avec React', 'Authentification JWT, gestion des employés, départements, absences et congés', 'Statistiques, rapports et export de données en PDF'],
    demo: '', repo: '' },
  { id: 'paiement', name: 'Application de paiement en ligne', year: '2025', type: 'Projet', mock: 'pay', color: '#4fd1b5',
    stack: ['Spring Boot', 'React', 'PostgreSQL', 'Postman'],
    summary: 'API de paiement et interface web connectées.',
    need: 'Permettre à des utilisateurs d’effectuer et de suivre des paiements via une interface web.',
    did: ['Conception de l’application et développement de l’API backend', 'Intégration frontend et backend, gestion de la base PostgreSQL', 'Tests des API avec Postman'],
    demo: '', repo: '' },
  { id: 'chat', name: 'Application de chat en temps réel', year: '2024', type: 'Projet', mock: 'chat', color: '#7c9cff',
    stack: ['Django'],
    summary: 'Messagerie avec comptes utilisateurs.',
    need: 'Échanger des messages instantanément entre utilisateurs identifiés.',
    did: ['Développement du chat avec gestion des utilisateurs', 'Fonctionnalités backend et gestion des interactions en temps réel'],
    demo: '', repo: '' },
  { id: 'shop', name: 'Application e-commerce', year: '2024', type: 'Projet', mock: 'shop', color: '#ff8a6b',
    stack: ['Django'],
    summary: 'Boutique en ligne avec produits et comptes clients.',
    need: 'Présenter un catalogue de produits et gérer les utilisateurs d’une boutique.',
    did: ['Gestion des produits et des utilisateurs', 'Conception des fonctionnalités backend', 'Gestion de la base de données'],
    demo: '', repo: '' },
  { id: 'ecole', name: 'Gestion scolaire', year: '2024', type: 'Projet', mock: 'school', color: '#b58cff',
    stack: ['Conception', 'Développement'],
    summary: 'Outil pour organiser les activités d’un établissement.',
    need: 'Faciliter la gestion des activités scolaires au quotidien.',
    did: ['Conception et développement d’une solution de gestion des activités scolaires'],
    demo: '', repo: '' },
  { id: 'stage', name: 'Stage chez Don Bosco Ankofafa', year: '2023', type: 'Expérience', mock: 'exp', color: '#f2b01e',
    stack: ['Support IT'],
    summary: 'Première mise en pratique en environnement professionnel.',
    need: 'Répondre aux besoins informatiques d’une structure à Fianarantsoa.',
    did: ['Mise en pratique des connaissances informatiques en environnement professionnel', 'Participation aux activités liées aux besoins informatiques de la structure'],
    demo: '', repo: '' },
]

const allStacks = ['Tous', ...Array.from(new Set(projects.flatMap(p => p.stack.filter(s => !['Conception', 'Développement', 'Support IT', 'Postman'].includes(s)))))]

function Cover({ p }) {
  return (
    <div className="cover" style={{ '--c': p.color }}>
      <div className="frame">
        <div className="bar"><i /><i /><i /></div>
        <div className={`screen ${p.mock}`}><b /><b /><b /><b /><b /><b /></div>
      </div>
    </div>
  )
}

export default function App() {
  const [filter, setFilter] = useState('Tous')
  const [open, setOpen] = useState(null)
  const dlg = useRef(null)
  const list = useMemo(() => projects.filter(p => filter === 'Tous' || p.stack.includes(filter)), [filter])
  const cur = projects.find(p => p.id === open)

  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (cur && !d.open) d.showModal()
    if (!cur && d.open) d.close()
  }, [cur])

  return (
    <>
      <header className="top">
        <a className="logo" href="#top">Léondroh<span>.réalisations</span></a>
        <a className="back" href={PORTFOLIO_URL}>Retour au portfolio</a>
      </header>

      <main id="top">
        <section className="intro">
          <div className="wrap">
            <h1>Ce que j’ai déjà construit.</h1>
            <p>Applications web, API et missions de terrain. Choisissez un projet pour voir le besoin de départ, ce que j’ai réalisé et les technologies utilisées.</p>
            <div className="chips" role="group" aria-label="Filtrer par technologie">
              {allStacks.map(s => (
                <button key={s} className={s === filter ? 'on' : ''} aria-pressed={s === filter} onClick={() => setFilter(s)}>{s}</button>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap grid">
          {list.map(p => (
            <button className="card" key={p.id} onClick={() => setOpen(p.id)}>
              <Cover p={p} />
              <div className="info">
                <span className="meta">{p.type} · {p.year}</span>
                <h2>{p.name}</h2>
                <p>{p.summary}</p>
                <ul className="tags">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
              </div>
            </button>
          ))}
          {list.length === 0 && <p className="empty">Aucun projet avec cette technologie. Choisissez « Tous ».</p>}
        </section>

        <section className="cta">
          <div className="wrap">
            <h2>Un projet similaire à confier ?</h2>
            <p>Je réponds avec une première estimation de délai et de budget.</p>
            <a className="btn" href={`mailto:${EMAIL}?subject=Projet freelance`}>Écrire à Léondroh</a>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Léondroh Ramarokoto · <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a> · <a href={PORTFOLIO_URL}>Portfolio</a></footer>

      <dialog ref={dlg} onClose={() => setOpen(null)} onClick={e => e.target === dlg.current && setOpen(null)}>
        {cur && (
          <div className="sheet">
            <button className="x" onClick={() => setOpen(null)} aria-label="Fermer">×</button>
            <Cover p={cur} />
            <div className="body">
              <span className="meta">{cur.type} · {cur.year}</span>
              <h2>{cur.name}</h2>
              <h3>Le besoin</h3><p>{cur.need}</p>
              <h3>Ce que j’ai réalisé</h3>
              <ul className="did">{cur.did.map(d => <li key={d}>{d}</li>)}</ul>
              <h3>Technologies</h3>
              <ul className="tags">{cur.stack.map(s => <li key={s}>{s}</li>)}</ul>
              <div className="links">
                {cur.demo && <a className="btn" href={cur.demo} target="_blank" rel="noreferrer">Voir le site</a>}
                {cur.repo && <a className="btn alt" href={cur.repo} target="_blank" rel="noreferrer">Code source</a>}
                {!cur.demo && !cur.repo && <a className="btn alt" href={GITHUB} target="_blank" rel="noreferrer">Voir mon GitHub</a>}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
