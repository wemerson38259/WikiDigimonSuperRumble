import { useEffect, useRef, useState } from 'react'

const paths = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  book: 'M4 19V5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1 0-4h14 M8 7h8 M8 11h6',
  layers: 'm12 3 9 5-9 5-9-5 9-5Z M3 12l9 5 9-5 M3 16l9 5 9-5',
  shield: 'm12 22 4-2.6c3-2 4-4 4-8.4V5l-8-3-8 3v6c0 4.4 1 6.4 4 8.4L12 22Z M9 12l2 2 4-4',
  search: 'M21 21l-4.5-4.5 M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  chevron: 'm9 18 6-6-6-6',
  down: 'm6 9 6 6 6-6',
  up: 'm6 12 6-6 6 6 M12 6v13',
  heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.8 7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z',
  home: 'm3 10 9-7 9 7v10h-6v-6H9v6H3z',
  info: 'M12 11v5 M12 7h.01 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  spark: 'm12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z',
  close: 'm6 6 12 12 M18 6 6 18',
  menu: 'M4 6h16 M4 12h16 M4 18h16',
  picture: 'M3 4h18v16H3z M5 17l5-5 4 4 2-2 3 3 M15 9h.01',
  external: 'M13 5h6v6 M19 5l-9 9 M10 5H5v14h14v-5',
}

function Icon({ name, size = 20, filled = false }: { name: keyof typeof paths; size?: number; filled?: boolean }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name]} /></svg>
}

const stages = [
  { name: 'Novato', dot: 'bg-[#16895e]', badge: 'bg-[#e5f7ed] text-[#146343]' },
  { name: 'Campeão', dot: 'bg-[#3170ef]', badge: 'bg-[#e8f0ff] text-[#2355b6]' },
  { name: 'Perfeito', dot: 'bg-[#8249db]', badge: 'bg-[#f1e9ff] text-[#6637a7]' },
  { name: 'Mega', dot: 'bg-[#d77818]', badge: 'bg-[#fff0dd] text-[#90500f]' },
] as const
type Stage = typeof stages[number]['name']
type Attribute = 'Vacina' | 'Dados' | 'Vírus'
type Entry = { name: string; image?: string; stage: Stage; attribute: Attribute; type: string; color: string; description: string }
const digimon: Entry[] = [
  { name: 'Agumon', stage: 'Novato', attribute: 'Vacina', type: 'Réptil', color: '#fff2d9', description: 'Um Digimon parecido com um pequeno dinossauro. É destemido e usa garras afiadas e rajadas de fogo para enfrentar seus adversários.' },
  { name: 'Gabumon', stage: 'Novato', attribute: 'Dados', type: 'Réptil', color: '#e9efff', description: 'Um Digimon tímido que veste uma pele de Garurumon. Por baixo dela, tem a aparência de um pequeno réptil com um chifre na testa.' },
  { name: 'Patamon', stage: 'Novato', attribute: 'Dados', type: 'Mamífero', color: '#fff0df', description: 'Um pequeno mamífero com orelhas grandes que funcionam como asas. Ele pode disparar ar comprimido pela boca.' },
  { name: 'Gatomon', image: 'Tailmon', stage: 'Campeão', attribute: 'Vacina', type: 'Besta Sagrada', color: '#f1eaff', description: 'Também conhecida como Tailmon, tem a aparência de um gato e carrega um Anel Sagrado na cauda. Suas luvas escondem garras poderosas.' },
  { name: 'Biyomon', image: 'Piyomon', stage: 'Novato', attribute: 'Vacina', type: 'Ave', color: '#ffeaf0', description: 'Também conhecida como Piyomon, é uma ave rosada que usa as asas como braços e ataca com uma espiral de chamas.' },
  { name: 'Tentomon', stage: 'Novato', attribute: 'Vacina', type: 'Inseto', color: '#e9f5ef', description: 'Um Digimon inseto de carapaça resistente. Apesar da aparência, tem um temperamento amigável.' },
  { name: 'Palmon', stage: 'Novato', attribute: 'Dados', type: 'Planta', color: '#eaf7df', description: 'Um Digimon planta com uma flor na cabeça. Seus dedos se estendem como cipós em combate.' },
  { name: 'Gomamon', stage: 'Novato', attribute: 'Vacina', type: 'Besta Marinha', color: '#e6f5ff', description: 'Um Digimon marinho coberto de pelo branco, adaptado a águas frias. É capaz de comandar pequenos peixes.' },
  { name: 'Greymon', stage: 'Campeão', attribute: 'Vacina', type: 'Dinossauro', color: '#fff2d9', description: 'Um grande Digimon dinossauro com uma carapaça na cabeça e chifres. Ataca com uma poderosa rajada de fogo.' },
  { name: 'Garurumon', stage: 'Campeão', attribute: 'Vacina', type: 'Besta', color: '#e9efff', description: 'Uma besta veloz com aparência de lobo e pelagem azul e branca. Suas presas e garras são especialmente resistentes.' },
  { name: 'Angemon', stage: 'Campeão', attribute: 'Vacina', type: 'Anjo', color: '#fff1dc', description: 'Um Digimon angelical de seis asas que carrega um bastão. Seu punho pode liberar energia sagrada.' },
  { name: 'Angewomon', stage: 'Perfeito', attribute: 'Vacina', type: 'Arcanjo', color: '#f3e9ff', description: 'Um Digimon angelical de oito asas, conhecido por disparar flechas de energia sagrada.' },
  { name: 'MetalGreymon', stage: 'Perfeito', attribute: 'Vacina', type: 'Ciborgue', color: '#fff2d9', description: 'Um Digimon dinossauro que substituiu partes do corpo por componentes mecânicos, incluindo uma garra metálica.' },
  { name: 'WereGarurumon', stage: 'Perfeito', attribute: 'Vacina', type: 'Homem-Besta', color: '#e9efff', description: 'Uma forma bípede de Garurumon que combina golpes de artes marciais com garras afiadas.' },
  { name: 'WarGreymon', stage: 'Mega', attribute: 'Vacina', type: 'Homem-Dragão', color: '#fff2d9', description: 'Um guerreiro da família Greymon que veste uma armadura de Chrome Digizoid e empunha as garras conhecidas como Dramon Killers.' },
  { name: 'MetalGarurumon', stage: 'Mega', attribute: 'Dados', type: 'Ciborgue', color: '#e9efff', description: 'Uma forma mecanizada de Garurumon, equipada com sensores e armas que disparam projéteis congelantes.' },
  { name: 'Guilmon', stage: 'Novato', attribute: 'Vírus', type: 'Réptil', color: '#ffe8ea', description: 'Um Digimon vermelho com aparência de dinossauro e uma Marca de Perigo no peito. Dispara bolas de fogo pela boca.' },
  { name: 'Impmon', stage: 'Novato', attribute: 'Vírus', type: 'Pequeno Demônio', color: '#f1eaff', description: 'Um Digimon travesso de aparência demoníaca que gosta de pregar peças e consegue conjurar pequenas chamas.' },
  { name: 'Devimon', stage: 'Campeão', attribute: 'Vírus', type: 'Anjo Caído', color: '#ebeaff', description: 'Um Digimon de asas negras e braços longos que usa suas garras para atingir adversários à distância.' },
]
const lines = [['Agumon', 'Greymon', 'MetalGreymon', 'WarGreymon'], ['Gabumon', 'Garurumon', 'WereGarurumon', 'MetalGarurumon'], ['Patamon', 'Angemon'], ['Gatomon', 'Angewomon']]
const attributeStyles: Record<Attribute, string> = { Vacina: 'bg-[#e8f0ff] text-[#2756b0]', Dados: 'bg-[#e5f6f3] text-[#126658]', Vírus: 'bg-[#fcebf1] text-[#943851]' }
const normalize = (word: string) => word.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const number = (entry: Entry) => `#${String(digimon.indexOf(entry) + 1).padStart(3, '0')}`
const primary = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg bg-[#2159ea] px-4.5 text-sm font-bold text-white shadow-[0_3px_5px_#164eb52b] transition-colors hover:bg-[#1746c7]'

function Brand() {
  return <span className="flex items-center gap-3 text-left">
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#2159ea] text-white shadow-[0_3px_7px_#2159ea3b]">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M10 2h4v4h4v4h4v4h-4v4h-4v4h-4v-4H6v-4H2v-4h4V6h4V2Zm0 8v4h4v-4h-4Z" fillRule="evenodd" /></svg>
    </span>
    <span><span className="block font-display text-[17px] leading-5 font-extrabold tracking-[-.035em]">Super Rumble</span><span className="block pt-0.5 text-xs leading-4 font-extrabold tracking-[.18em] text-[#275bdc]">DIGIMON WIKI</span></span>
  </span>
}

function Art({ entry, className }: { entry: Entry; className: string }) {
  const [error, setError] = useState(false)
  return error ? <span role="img" aria-label={`Imagem de ${entry.name} indisponível`} className="text-[#526282]"><Icon name="picture" size={48} /></span> 
    : <img className={className} src={`/digimon/${entry.image || entry.name}.webp`} alt={entry.name} onError={() => setError(true)} />
}

function Badge({ value, kind }: { value: Stage | Attribute; kind: 'stage' | 'attribute' }) {
  const stage = stages.find(item => item.name === value)
  return <span className={`inline-flex w-fit items-center gap-1 rounded-md px-2 py-1 text-xs leading-4 font-bold ${kind === 'stage' ? stage?.badge : attributeStyles[value as Attribute]}`}>{kind === 'attribute' && <Icon name="shield" size={12} />}{value}</span>
}

function Card({ entry, favorite, onFavorite, onOpen }: { entry: Entry; favorite: boolean; onFavorite: () => void; onOpen: () => void }) {
  return <article className="relative rounded-2xl border border-[#e0e7f2] bg-white shadow-[0_2px_5px_#213a6607] transition-shadow hover:shadow-md">
    <button className="group block w-full rounded-2xl text-left" onClick={onOpen} aria-label={`Ver ficha de ${entry.name}`}>
      <div className="relative flex h-[155px] items-center justify-center overflow-hidden rounded-t-[15px] sm:h-[164px]" style={{ backgroundColor: entry.color }}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,#fff8_0%,transparent_67%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(#495c8c29_0.75px,transparent_0.75px)] bg-[size:12px_12px] opacity-50" />
        <span className="absolute top-3 left-3 z-10 rounded-md border border-white/80 bg-white/75 px-2 py-0.5 font-mono text-xs font-bold text-[#4c5b77]">{number(entry)}</span>
        <Art entry={entry} className="relative mt-2 h-[82%] w-[81%] object-contain drop-shadow-[0_7px_5px_#2c36552b] transition-transform group-hover:scale-105" />
      </div>
      <div className="p-3.5 sm:p-4">
        <div className="mb-2.5 flex items-center justify-between gap-1">
          <h3 className="min-w-0 break-words font-display text-[17px] leading-5 font-extrabold tracking-[-.025em] sm:text-[19px]">{entry.name}</h3>
          <span className="text-[#335fc2]"><Icon name="chevron" size={16} /></span>
        </div>
        <div className="flex flex-wrap gap-1.5"><Badge value={entry.stage} kind="stage" /><Badge value={entry.attribute} kind="attribute" /></div>
      </div>
    </button>
    <button type="button" aria-label={`${favorite ? 'Remover' : 'Salvar'} ${entry.name} ${favorite ? 'dos' : 'nos'} favoritos`} aria-pressed={favorite} className={`absolute top-2 right-2 grid h-11 w-11 place-items-center rounded-lg border border-white/90 bg-white/85 shadow-sm hover:bg-white ${favorite ? 'text-[#bc295b]' : 'text-[#465677]'}`} onClick={onFavorite}><Icon name="heart" size={17} filled={favorite} /></button>
  </article>
}

export default function App() {
  const [nav, setNav] = useState<'home' | 'catalog' | 'favorites'>('home')
  const [stage, setStage] = useState<Stage | 'Todos'>('Todos')
  const [attribute, setAttribute] = useState<Attribute | 'Todos'>('Todos')
  const [sort, setSort] = useState('index')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState<string[]>([])
  const [panel, setPanel] = useState<Entry | 'about' | null>(null)
  const [menu, setMenu] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const catalogRef = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const menuTrigger = useRef<HTMLButtonElement>(null)
  const menuStart = useRef<HTMLButtonElement>(null)
  const showHero = nav === 'home' && !query

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (event.key === '/' && !event.altKey && !event.ctrlKey && !event.metaKey && !(event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable]')) && !dialog.current?.open) {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  useEffect(() => {
    if (panel && !dialog.current?.open) dialog.current?.showModal()
    if (!panel && dialog.current?.open) dialog.current.close()
  }, [panel])

  useEffect(() => {
    if (!menu) return
    menuStart.current?.focus()
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenu(false); menuTrigger.current?.focus() }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [menu])

  const filtered = digimon.filter(item =>
    (nav !== 'favorites' || favorites.includes(item.name)) &&
    (stage === 'Todos' || item.stage === stage) &&
    (attribute === 'Todos' || item.attribute === attribute) &&
    normalize(`${item.name} ${item.image || ''} ${item.type}`).includes(normalize(query.trim())),
  ).sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name, 'pt-BR') : sort === 'reverse' ? b.name.localeCompare(a.name, 'pt-BR') : digimon.indexOf(a) - digimon.indexOf(b))

  const changeView = (view: typeof nav, level: Stage | 'Todos' = 'Todos') => {
    setNav(view)
    setStage(level)
    setAttribute('Todos')
    setQuery('')
    setMenu(false)
    window.scrollTo({ top: 0 })
  }
  const toggleFavorite = (name: string) => setFavorites(current => current.includes(name) ? current.filter(item => item !== name) : [...current, name])
  const reset = () => { setStage('Todos'); setAttribute('Todos'); setQuery(''); setSort('index') }
  const navStyle = (active: boolean) => `flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold ${active ? 'bg-[#eaf0ff] text-[#1e52d2]' : 'text-[#465776] hover:bg-[#f1f5ff] hover:text-[#1e52d2]'}`

  return <div className="min-h-screen bg-[#f6f8fc] text-[#14213e]">
    {menu && <button tabIndex={-1} aria-label="Fechar menu" onClick={() => { setMenu(false); menuTrigger.current?.focus() }} className="fixed inset-0 z-30 bg-[#12213e66] lg:hidden" />}
    <aside id="sidebar" aria-label="Menu principal" className={`${menu ? 'flex' : 'hidden'} fixed inset-y-0 left-0 z-40 w-[232px] flex-col overflow-y-auto border-r border-[#e3e9f2] bg-white lg:flex`}>
      <button ref={menuStart} className="mx-4 my-3 rounded-xl px-2 py-2.5" onClick={() => changeView('home')} aria-label="Super Rumble Wiki — início"><Brand /></button>
      <nav className="space-y-7 px-4 pt-5">
        <div>
          <p className="mb-2 px-3 text-xs font-extrabold tracking-[.13em] text-[#5a6b87]">NAVEGAÇÃO</p>
          <div className="space-y-1">
            <button aria-current={nav === 'home' ? 'page' : undefined} className={navStyle(nav === 'home')} onClick={() => changeView('home')}><Icon name="home" size={18} /> Início</button>
            <button aria-current={nav === 'catalog' && stage === 'Todos' ? 'page' : undefined} className={navStyle(nav === 'catalog' && stage === 'Todos')} onClick={() => changeView('catalog')}><Icon name="book" size={18} /> Catálogo Digimon</button>
            <button aria-current={nav === 'favorites' ? 'page' : undefined} className={navStyle(nav === 'favorites')} onClick={() => changeView('favorites')}><Icon name="heart" size={18} /> Favoritos {favorites.length > 0 && <span className="ml-auto text-xs">{favorites.length}</span>}</button>
          </div>
        </div>
        <div>
          <p className="mb-2 px-3 text-xs font-extrabold tracking-[.13em] text-[#5a6b87]">POR ESTÁGIO</p>
          {stages.map(item => <button key={item.name} aria-pressed={nav === 'catalog' && stage === item.name} className={navStyle(nav === 'catalog' && stage === item.name)} onClick={() => changeView('catalog', item.name)}><span className={`mx-1.5 h-2 w-2 rounded-full ${item.dot}`} />{item.name}</button>)}
        </div>
      </nav>
      <div className="mt-auto p-4">
        <button className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold text-[#465776] hover:bg-[#f1f5ff]" onClick={() => { setMenu(false); setPanel('about') }}><Icon name="info" size={18} /> Sobre a Wiki</button>
        <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-[#e2eaff] bg-[#f3f6ff] px-3 py-3 text-sm font-bold text-[#354f82]"><span className="h-2 w-2 rounded-full bg-[#2159ea] ring-4 ring-[#dce7ff]" /> Projeto de fãs</div>
      </div>
    </aside>

    <div className="lg:pl-[232px]">
      <header className="sticky top-0 z-20 border-b border-[#e3e9f2] bg-white">
        <div className="mx-auto flex h-[69px] max-w-[1536px] items-center gap-3 px-4 sm:px-7 xl:px-9">
          <button ref={menuTrigger} aria-label="Abrir menu" aria-expanded={menu} aria-controls="sidebar" onClick={() => setMenu(true)} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-[#e3e9f2] text-[#33507e] lg:hidden"><Icon name="menu" /></button>
          <div className="relative flex w-full max-w-[405px] items-center">
            <span className="pointer-events-none absolute left-3.5 text-[#526583]"><Icon name="search" size={18} /></span>
            <input ref={searchRef} aria-label="Buscar Digimon" placeholder="Buscar um Digimon..." value={query} onChange={event => setQuery(event.target.value)} className="h-11 w-full min-w-0 rounded-lg border border-[#e2e9f4] bg-[#f6f8fc] pr-11 pl-10 text-sm placeholder:text-[#526583]" />
            {query ? <button onClick={() => { setQuery(''); searchRef.current?.focus() }} aria-label="Limpar busca" className="absolute right-0 grid h-11 w-11 place-items-center rounded-lg text-[#526583]"><Icon name="close" size={16} /></button> : <kbd aria-hidden="true" className="pointer-events-none absolute right-3 hidden rounded border border-[#dce4f1] bg-white px-1.5 py-0.5 text-xs text-[#526583] sm:block">/</kbd>}
          </div>
          <button onClick={() => setPanel('about')} className="ml-auto flex h-11 shrink-0 items-center gap-2 rounded-lg border border-[#e2e9f4] px-3 text-sm font-bold text-[#365486] hover:bg-[#f2f6ff]" aria-label="Sobre a wiki"><Icon name="info" size={17} /><span className="hidden sm:inline">Sobre a Wiki</span></button>
        </div>
      </header>

      <main className="mx-auto max-w-[1536px] px-4 pt-5 pb-9 sm:px-7 xl:px-9">
        <nav aria-label="Localização" className="mb-3 flex items-center gap-2 text-sm text-[#526583]">
          <button onClick={() => changeView('home')} className="flex min-h-11 items-center gap-2 rounded-md hover:text-[#2159ea]"><Icon name="home" size={16} /> Wiki</button>
          <Icon name="chevron" size={13} /><span className="font-bold text-[#213658]">{nav === 'favorites' ? 'Favoritos' : nav === 'catalog' ? 'Catálogo Digimon' : 'Página inicial'}</span>
        </nav>

        {showHero && <>
          <section className="relative isolate overflow-hidden rounded-[20px] border border-[#d9e7fa] bg-[#eaf5fc]">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(#4381d626_1px,transparent_1px)] bg-[size:18px_18px]" />
            <img src="/digimon/hero.webp" alt="" className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-[66%_44%] sm:w-[80%] sm:object-right" onError={event => { event.currentTarget.hidden = true }} />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#edf6fd_5%,#edf6fdf2_35%,#edf6fd4d_100%)] sm:bg-[linear-gradient(90deg,#edf6fd_4%,#edf6fd_23%,#edf6fdd9_41%,#edf6fd00_68%)]" />
            <div className="relative px-5 py-8 sm:px-9 sm:py-9 xl:px-11">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cbdcff] bg-[#e7efff] px-3 py-1 text-xs font-extrabold tracking-[.1em] text-[#2253c8]"><Icon name="spark" size={13} /> WIKI DA COMUNIDADE</span>
              <h1 className="mt-3.5 font-display text-[clamp(2.38rem,4.55vw,4.4rem)] leading-[.99] font-extrabold tracking-[-.065em]">Explore o <br /><span className="text-[#2159ea]">Mundo Digital.</span></h1>
              <p className="mt-4 max-w-[380px] text-sm leading-[1.65] font-medium text-[#3d5172] sm:text-base">Seu guia para Digimon Super Rumble. Descubra Digimon, atributos e linhas de evolução em um só lugar.</p>
              <button className={`${primary} mt-5`} onClick={() => catalogRef.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Explorar catálogo <Icon name="arrow" size={17} /></button>
            </div>
            <button onClick={() => setPanel(digimon[14])} className="absolute right-3 bottom-3 hidden min-h-11 items-center gap-2 rounded-full border border-white/90 bg-white/90 px-3.5 text-sm font-bold text-[#294269] hover:bg-white md:inline-flex"><Icon name="spark" size={15} /> WarGreymon</button>
          </section>

          <section aria-label="Resumo do catálogo" className="mt-4 grid gap-2.5 sm:grid-cols-3 sm:gap-3">
            {([
              ['book', String(digimon.length), 'Digimon catalogados', 'bg-[#eaf0ff] text-[#2457d5]'],
              ['layers', String(stages.length), 'Estágios no catálogo', 'bg-[#eee9ff] text-[#6840bb]'],
              ['shield', String(new Set(digimon.map(entry => entry.attribute)).size), 'Atributos no catálogo', 'bg-[#e5f6ef] text-[#16715b]'],
            ] as const).map(([icon, value, label, style]) => <div key={label} className="flex min-h-[72px] items-center gap-3.5 rounded-xl border border-[#e2e9f3] bg-white px-3.5 py-2.5 shadow-[0_2px_4px_#233b6510] sm:px-4"><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${style}`}><Icon name={icon} size={20} /></span><div className="min-w-0"><span className="block font-display text-[23px] leading-6 font-extrabold">{value}</span><span className="block text-sm font-medium text-[#4d607e]">{label}</span></div></div>)}
          </section>
        </>}

        <section ref={catalogRef} className={`scroll-mt-[88px] ${showHero ? 'mt-7' : 'mt-2'}`} aria-labelledby="catalog-title">
          <div className="mb-4">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold tracking-[.14em] text-[#275bdc]"><Icon name={nav === 'favorites' ? 'heart' : 'grid'} size={13} /> {nav === 'favorites' ? 'SUA LISTA' : 'ENCICLOPÉDIA DIGITAL'}</div>
            <h2 id="catalog-title" className="font-display text-[30px] leading-tight font-extrabold tracking-[-.045em] sm:text-[34px]">{nav === 'favorites' ? 'Seus favoritos' : 'Catálogo de Digimon'}</h2>
            <p className="mt-1 text-sm font-medium text-[#4d607e]">{nav === 'favorites' ? 'Os Digimon que você salvou nesta sessão.' : 'Encontre seu Digimon por nome, estágio ou atributo.'}</p>
          </div>

          <div aria-label="Filtros do catálogo" className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[#e1e8f3] bg-white p-2">
            <div className="flex flex-wrap items-center gap-1" aria-label="Estágio">
              {(['Todos', ...stages.map(item => item.name)] as const).map(item => <button key={item} aria-pressed={stage === item} onClick={() => setStage(item)} className={`min-h-11 rounded-lg px-2.5 text-sm font-bold sm:px-3.5 ${stage === item ? 'bg-[#2159ea] text-white shadow-sm' : 'text-[#4b5d7a] hover:bg-[#eff4ff]'}`}>{item}</button>)}
            </div>
            <label className="relative flex items-center">
              <span className="pointer-events-none absolute left-2.5 text-[#526583]"><Icon name="shield" size={16} /></span>
              <select aria-label="Filtrar por atributo" className="h-11 w-[174px] appearance-none rounded-lg border border-[#e2e9f4] bg-[#f8faff] pr-7 pl-8 text-sm font-semibold text-[#415471]" value={attribute} onChange={event => setAttribute(event.target.value as Attribute | 'Todos')}><option value="Todos">Todos os atributos</option>{(['Vacina', 'Dados', 'Vírus'] as const).map(item => <option key={item}>{item}</option>)}</select>
              <span className="pointer-events-none absolute right-2 text-[#526583]"><Icon name="down" size={15} /></span>
            </label>
          </div>
          <div className="my-1 flex flex-wrap items-center justify-between gap-x-2">
            <p aria-live="polite" className="text-sm font-semibold text-[#4c607f]">Exibindo <strong className="text-[#1b3257]">{filtered.length}</strong> Digimon{query.trim() && <> para “{query.trim()}”</>}</p>
            <label className="relative flex items-center text-sm font-semibold text-[#4c607f]">
              <span className="hidden sm:inline">Ordenar:</span>
              <select aria-label="Ordenar catálogo" className="h-11 appearance-none rounded-md bg-transparent py-1 pr-6 pl-2 font-bold text-[#21385d]" value={sort} onChange={event => setSort(event.target.value)}><option value="index">Nº do catálogo</option><option value="name">Nome: A–Z</option><option value="reverse">Nome: Z–A</option></select>
              <span className="pointer-events-none absolute right-1"><Icon name="down" size={14} /></span>
            </label>
          </div>

          {filtered.length ? <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {filtered.map(entry => <Card key={entry.name} entry={entry} favorite={favorites.includes(entry.name)} onFavorite={() => toggleFavorite(entry.name)} onOpen={() => setPanel(entry)} />)}
          </div> : <div className="grid justify-items-center gap-3 rounded-2xl border border-[#e1e8f3] bg-white px-4 py-12 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#eaf0ff] text-[#2159ea]"><Icon name={nav === 'favorites' && !favorites.length ? 'heart' : 'search'} /></span>
            <h3 className="font-display text-xl font-extrabold">{nav === 'favorites' && !favorites.length ? 'Nenhum favorito salvo' : 'Nenhum Digimon encontrado'}</h3>
            <p className="text-sm text-[#4c607f]">{nav === 'favorites' && !favorites.length ? 'Toque no coração de uma ficha para adicioná-la aqui.' : 'Tente outro nome ou remova os filtros.'}</p>
            <button className={primary} onClick={nav === 'favorites' && !favorites.length ? () => changeView('catalog') : reset}>{nav === 'favorites' && !favorites.length ? 'Ver catálogo' : 'Limpar filtros'}</button>
          </div>}
        </section>
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#dfe7f2] pt-3 text-sm text-[#50617d]"><span>Super Rumble Wiki · Projeto de fãs, não oficial.</span><button onClick={() => window.scrollTo({ top: 0 })} className="inline-flex min-h-11 items-center gap-2 rounded-md font-bold text-[#2656c6]"><Icon name="up" size={16} /> Voltar ao topo</button></footer>
      </main>
    </div>

    <dialog ref={dialog} aria-labelledby="dialog-title" onClose={() => setPanel(null)} onClick={event => { if (event.target === dialog.current) setPanel(null) }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[540px] overflow-auto rounded-[20px] border border-[#e1e8f3] bg-white p-0 text-[#14213e] shadow-2xl backdrop:bg-[#10234c88]">
      {panel && <div className="relative">
        <button autoFocus onClick={() => setPanel(null)} aria-label="Fechar janela" className="absolute top-3 right-3 z-10 grid h-11 w-11 place-items-center rounded-lg border border-[#e1e8f3] bg-white text-[#435879] hover:bg-[#eef4ff]"><Icon name="close" /></button>
        {panel === 'about' ? <div className="space-y-4 p-6 pt-8 sm:p-8">
          <p className="text-xs font-extrabold tracking-[.14em] text-[#275bdc]">PROJETO DE FÃS</p><h2 id="dialog-title" className="font-display text-3xl font-extrabold">Sobre a Wiki</h2>
          <p className="text-sm leading-6 text-[#415471]">A Super Rumble Wiki é um guia não oficial em português. Esta versão reúne uma seleção inicial de {digimon.length} fichas e ainda não cobre todo o elenco do jogo.</p>
          <p className="text-sm leading-6 text-[#415471]">As fichas descrevem as espécies e suas linhas conhecidas na franquia. Requisitos, disponibilidade e ramificações específicas de Super Rumble ainda precisam de confirmação. Os favoritos ficam disponíveis apenas nesta sessão.</p>
          <a href="https://digi-api.com/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-bold text-[#2155c9]">Imagens do catálogo: Digi-API <Icon name="external" size={16} /></a>
        </div> : <>
          <div className="grid h-[210px] place-items-center bg-[radial-gradient(circle,#fff8,transparent_70%)]" style={{ backgroundColor: panel.color }}><Art key={panel.name} entry={panel} className="h-[170px] w-4/5 object-contain drop-shadow-[0_7px_5px_#2c36552b]" /></div>
          <div className="space-y-4 p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2"><div><span className="font-mono text-sm font-bold text-[#526583]">{number(panel)}</span><h2 id="dialog-title" className="break-all font-display text-3xl font-extrabold">{panel.name}</h2></div><button aria-pressed={favorites.includes(panel.name)} onClick={() => toggleFavorite(panel.name)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#e1e8f3] px-3 text-sm font-bold text-[#34517e] hover:bg-[#eef4ff]"><Icon name="heart" size={17} filled={favorites.includes(panel.name)} />{favorites.includes(panel.name) ? 'Salvo' : 'Favoritar'}</button></div>
            <div className="flex flex-wrap items-center gap-2"><Badge value={panel.stage} kind="stage" /><Badge value={panel.attribute} kind="attribute" /><span className="text-sm font-semibold text-[#526583]">{panel.type}</span></div>
            <p className="text-sm leading-6 text-[#415471]">{panel.description}</p>
            <div className="border-t border-[#e1e8f3] pt-4">
              <h3 className="font-display text-lg font-extrabold">Linha evolutiva de referência</h3>
              <p className="mt-1 text-sm text-[#526583]">Referência da franquia, não um guia de evolução no jogo.</p>
              <div className="mt-2 flex flex-wrap items-center gap-1">
                {(lines.find(line => line.includes(panel.name)) || []).map((name, index) => <span key={name} className="inline-flex items-center gap-1">{index > 0 && <Icon name="chevron" size={14} />}<button aria-current={name === panel.name ? 'true' : undefined} className={`min-h-11 rounded-lg px-2 text-sm font-bold ${name === panel.name ? 'bg-[#2159ea] text-white' : 'bg-[#edf3ff] text-[#2555bc] hover:bg-[#dee9ff]'}`} onClick={() => { const entry = digimon.find(item => item.name === name); if (entry) { setPanel(entry); dialog.current?.scrollTo({ top: 0 }) } }}>{name}</button></span>)}
                {!lines.some(line => line.includes(panel.name)) && <p className="text-sm text-[#526583]">Linha ainda não cadastrada.</p>}
              </div>
            </div>
          </div>
        </>}
      </div>}
    </dialog>
  </div>
}
