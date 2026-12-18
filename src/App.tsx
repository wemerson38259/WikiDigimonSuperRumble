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
  table: 'M3 4h18v16H3z M3 9h18 M3 14h18 M9 9v11',
  tune: 'M3 6h18 M3 12h18 M3 18h18 M8 3v6 M16 9v6 M10 15v6',
}

function Icon({ name, size = 20, filled = false }: { name: keyof typeof paths; size?: number; filled?: boolean }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name]} /></svg>
}

const stages = [
  { name: 'Novato', dot: 'bg-[#59c5ff]', badge: 'border-[#25527b] bg-[#102943] text-[#9edaff]' },
  { name: 'Campeão', dot: 'bg-[#5de7c0]', badge: 'border-[#215957] bg-[#102f35] text-[#9aecd8]' },
  { name: 'Perfeito', dot: 'bg-[#b488ff]', badge: 'border-[#513e7b] bg-[#251d40] text-[#dfcaff]' },
  { name: 'Mega', dot: 'bg-[#ffc277]', badge: 'border-[#634c39] bg-[#332821] text-[#ffd5a6]' },
] as const
type Stage = typeof stages[number]['name']
type Attribute = 'Vacina' | 'Dados' | 'Vírus'
const elements = ['Água', 'Fogo', 'Terra', 'Luz', 'Trevas', 'Gelo', 'Vento', 'Metal', 'Planta', 'Físico', 'Trovão'] as const
const skillSlots = [['skill1', 'Skill 1'], ['skill2', 'Skill 2'], ['skill3', 'Skill 3']] as const
const skillEffects = [['cc', 'CC'], ['dot', 'DoT'], ['defBreak', 'Def Break']] as const
type Element = (typeof elements)[number]
type SkillSlot = (typeof skillSlots)[number][0]
type SkillEffect = (typeof skillEffects)[number][0]
const combatColumns = [
  ['STRONG', 'strong', 'w-[66px]'],
  ['WEAK', 'weak', 'w-[60px]'],
  ['FIELD', 'field', 'w-[88px]'],
  ['HP', 'hp', 'w-[44px]'],
  ['SP', 'sp', 'w-[44px]'],
  ['STR', 'str', 'w-[44px]'],
  ['INT', 'int', 'w-[44px]'],
  ['DEF', 'def', 'w-[44px]'],
  ['RES', 'res', 'w-[44px]'],
  ['SPD', 'spd', 'w-[44px]'],
  ['CC', 'cc', 'w-[50px]'],
  ['DOT', 'dot', 'w-[50px]'],
  ['DEF BREAK', 'defBreak', 'w-[80px]'],
  ['SKILL 1', 'skill1', 'w-[88px]'],
  ['SKILL 2', 'skill2', 'w-[88px]'],
  ['SKILL 3', 'skill3', 'w-[88px]'],
] as const
type CombatField = (typeof combatColumns)[number][1]
type CombatData = Partial<
  Record<'strong' | 'weak' | SkillSlot, readonly Element[]> &
  Record<SkillEffect, boolean> &
  Record<Exclude<CombatField, 'strong' | 'weak' | SkillSlot | SkillEffect>, string | number>
>
type Entry = { name: string; image?: string; stage: Stage; attribute: Attribute; type: string; color: string; description: string; combat?: CombatData }
type CombatFilters = { weak: Element | ''; strong: Element | ''; skillSlot: SkillSlot | ''; skillElement: Element | ''; effect: SkillEffect | '' }
const emptyCombatFilters: CombatFilters = { weak: '', strong: '', skillSlot: '', skillElement: '', effect: '' }
const elementOptions = elements.map(element => [element, element] as const)

function matchesCombat(combat: CombatData | undefined, { weak, strong, skillSlot, skillElement, effect }: CombatFilters) {
  return (!weak || combat?.weak?.includes(weak)) &&
    (!strong || combat?.strong?.includes(strong)) &&
    (!effect || combat?.[effect] === true) &&
    (!skillElement || (skillSlot
      ? combat?.[skillSlot]?.includes(skillElement)
      : skillSlots.some(([slot]) => combat?.[slot]?.includes(skillElement))))
}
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
const attributes = [
  { name: 'Dados', code: 'Da', style: 'text-[#7bbeff] bg-[#112c51]' },
  { name: 'Vacina', code: 'Va', style: 'text-[#85ee86] bg-[#163521]' },
  { name: 'Vírus', code: 'Vi', style: 'text-[#ff9c83] bg-[#46221d]' },
] as const
const normalize = (word: string) => word.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const number = (entry: Entry) => `#${String(digimon.indexOf(entry) + 1).padStart(3, '0')}`
const control = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#2a527c] bg-[#0a192f] px-3 text-sm font-bold text-[#c6dbf4] hover:border-[#56cbf4] hover:bg-[#102b49]'
const activeControl = 'border-[#4acdfb] bg-[#103556] text-[#f0fbff] shadow-[inset_0_0_12px_#19b9ff35,0_0_8px_#19b9ff20]'

function FilterSelect<Value extends string>({ label, all, options, value, onChange }: { label: string; all: string; options: readonly (readonly [Value, string])[]; value: Value | ''; onChange: (value: Value | '') => void }) {
  return <label className="block min-w-0">
    <span className="mb-1 block font-display text-sm font-bold tracking-wide text-[#a7c8e8] uppercase">{label}</span>
    <span className="relative block">
      <select value={value} onChange={event => onChange(event.target.value as Value | '')} className={`${control} w-full appearance-none pr-8 ${value ? activeControl : ''}`}>
        <option value="">{all}</option>
        {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </select>
      <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-[#75cfef]"><Icon name="down" size={15} /></span>
    </span>
  </label>
}

function CombatValue({ value }: { value: CombatData[CombatField] }) {
  if (value == null) return <span className="text-[#8caac8]">—</span>
  if (typeof value === 'boolean') return value ? 'Sim' : 'Não'
  if (typeof value === 'object') return value.length ? value.join(', ') : 'Nenhum'
  return value
}

function Brand() {
  return <span className="flex items-center gap-2.5 text-left">
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-[#28679b] bg-[#102e53] text-[#85e8ff] shadow-[inset_0_0_12px_#249cf755]">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M10 2h4v4h4v4h4v4h-4v4h-4v4h-4v-4H6v-4H2v-4h4V6h4V2Zm0 8v4h4v-4h-4Z" fillRule="evenodd" /></svg>
    </span>
    <span><span className="block font-display text-[20px] leading-5 font-bold tracking-[.02em] text-[#eef7ff]">Super Rumble</span><span className="hidden pt-0.5 font-mono text-xs leading-4 font-bold tracking-[.12em] text-[#78cbe9] sm:block">DIGIMON WIKI</span></span>
  </span>
}

function Art({ entry, className }: { entry: Entry; className: string }) {
  const [error, setError] = useState(false)
  return error ? <span role="img" aria-label={`Imagem de ${entry.name} indisponível`} className="text-[#8dc6ed]"><Icon name="picture" size={20} /></span>
    : <img className={className} src={`/digimon/${entry.image || entry.name}.webp`} alt={entry.name} onError={() => setError(true)} />
}

function Badge({ value, kind }: { value: Stage | Attribute; kind: 'stage' | 'attribute' }) {
  const stage = stages.find(item => item.name === value)
  return <span className={`inline-flex w-fit items-center gap-1.5 rounded border px-2 py-1 text-xs leading-4 font-bold ${kind === 'stage' ? stage?.badge : `border-current ${attributes.find(item => item.name === value)?.style}`}`}>{kind === 'attribute' && <Icon name="shield" size={12} />}{value}</span>
}

function AttributeSigil({ value }: { value: Attribute }) {
  const item = attributes.find(item => item.name === value)!
  return <span aria-hidden="true" className={`relative isolate grid h-[29px] w-[30px] shrink-0 place-items-center font-display text-base leading-none font-bold ${item.style.split(' ')[0]}`}>
    <svg viewBox="0 0 30 30" width="29" height="29" className="absolute inset-0 -z-10"><path d="m15 2 11 6v14l-11 6-11-6V8Z" fill="currentColor" fillOpacity=".13" stroke="currentColor" strokeWidth="1.25" /></svg>{item.code}
  </span>
}

function FavoriteButton({ entry, favorite, onFavorite, className = '' }: { entry: Entry; favorite: boolean; onFavorite: () => void; className?: string }) {
  return <button type="button" aria-label={`${favorite ? 'Remover' : 'Salvar'} ${entry.name} ${favorite ? 'dos' : 'nos'} favoritos`} aria-pressed={favorite} className={`grid h-11 w-11 place-items-center rounded-md hover:bg-[#153454] ${favorite ? 'text-[#ff91c5]' : 'text-[#8aafcf]'} ${className}`} onClick={onFavorite}><Icon name="heart" size={17} filled={favorite} /></button>
}

function Card({ entry, favorite, onFavorite, onOpen }: { entry: Entry; favorite: boolean; onFavorite: () => void; onOpen: () => void }) {
  return <article className="relative rounded-lg border border-[#244a72] bg-[#071426] transition-colors hover:border-[#4bc9f5]">
    <button className="group block w-full rounded-lg text-left" onClick={onOpen} aria-label={`Ver ficha de ${entry.name}`}>
      <div className="relative flex h-[155px] items-center justify-center overflow-hidden rounded-t-lg bg-[#0b1b33] sm:h-[164px]">
        <div className="absolute inset-0 opacity-25" style={{ backgroundImage: `radial-gradient(circle at 50% 57%, ${entry.color}, transparent 70%)` }} />
        <div className="absolute inset-0 bg-[radial-gradient(#78dfff35_0.75px,transparent_0.75px)] bg-[size:12px_12px]" />
        <span className="absolute top-3 left-3 z-10 rounded border border-[#376089] bg-[#091931] px-2 py-0.5 font-mono text-xs font-bold text-[#b4d9f7]">{number(entry)}</span>
        <Art entry={entry} className="relative mt-2 h-[82%] w-[81%] object-contain drop-shadow-[0_7px_5px_#2c36552b] transition-transform group-hover:scale-105" />
      </div>
      <div className="p-3.5 sm:p-4">
        <div className="mb-2.5 flex items-center justify-between gap-1">
          <h3 className="min-w-0 break-words font-display text-[17px] leading-5 font-extrabold tracking-[-.025em] sm:text-[19px]">{entry.name}</h3>
          <span className="text-[#77d9ff]"><Icon name="chevron" size={16} /></span>
        </div>
        <div className="flex flex-wrap gap-1.5"><Badge value={entry.stage} kind="stage" /><Badge value={entry.attribute} kind="attribute" /></div>
      </div>
    </button>
    <FavoriteButton entry={entry} favorite={favorite} onFavorite={onFavorite} className="absolute top-2 right-2 border border-[#376089] bg-[#091931]" />
  </article>
}

function DigimonTable({ entries, favorites, onFavorite, onOpen }: { entries: Entry[]; favorites: string[]; onFavorite: (name: string) => void; onOpen: (entry: Entry) => void }) {
  return <div>
    <p id="combat-table-note" className="mb-2 text-sm text-[#aec8e5]">— indica dados ainda não confirmados. <span className="2xl:hidden">Deslize a tabela para ver mais colunas.</span></p>
    <div role="region" tabIndex={0} aria-label="Tabela da Digidex" aria-describedby="combat-table-note" className="max-w-full overflow-x-auto rounded-lg border border-[#275580] bg-[#061122] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#85ddfb]">
      <table className="w-full min-w-[1210px] table-fixed border-separate border-spacing-0 text-left text-sm">
        <caption className="sr-only">Atributos e dados de combate dos Digimon</caption>
        <thead className="bg-[#0e2440] font-display text-sm leading-tight font-bold tracking-[.055em] text-[#9bc9ee]">
          <tr>
            <th scope="col" className="sticky left-0 z-10 w-[172px] border-b border-[#2a5480] bg-[#0e2440] py-2.5 pl-3 shadow-[1px_0_0_#2a5480] sm:w-[218px]">DIGIMON</th>
            <th scope="col" className="w-[70px] border-b border-[#2a5480] py-2.5 text-center">TYPE</th>
            {combatColumns.map(([title, key, width]) => <th key={key} scope="col" className={`${width} whitespace-nowrap border-b border-[#2a5480] px-1 py-2.5 text-center`}>{title}</th>)}
          </tr>
        </thead>
        <tbody className="text-[#c6dcf1]">
          {entries.map(entry => <tr key={entry.name} className="group bg-[#061122] even:bg-[#081629] hover:bg-[#102641] [&:not(:last-child)>*]:border-b [&>*]:border-[#1b3555]">
            <th scope="row" className="sticky left-0 z-10 bg-inherit py-1 pl-2 pr-0.5 text-left shadow-[1px_0_0_#1b3555] sm:pl-3">
              <div className="flex items-center">
                <button onClick={() => onOpen(entry)} className="flex min-h-11 min-w-0 flex-1 items-center gap-1.5 rounded text-left font-semibold leading-tight text-[#eaf5ff] hover:text-[#8de6ff] sm:gap-2.5" aria-label={`Ver ficha de ${entry.name}`}>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded border border-[#2b6191] bg-[radial-gradient(circle,#284b6c,#0b1b31)] sm:h-9 sm:w-9"><Art entry={entry} className="h-6 w-6 object-contain sm:h-8 sm:w-8" /></span>
                  <span className="min-w-0 [overflow-wrap:anywhere]">{entry.name}</span>
                </button>
                <FavoriteButton entry={entry} favorite={favorites.includes(entry.name)} onFavorite={() => onFavorite(entry.name)} className="shrink-0" />
              </div>
            </th>
            <td className="text-center"><span className="inline-flex" title={entry.attribute}><AttributeSigil value={entry.attribute} /><span className="sr-only">{entry.attribute}</span></span></td>
            {combatColumns.map(([, key]) => <td key={key} className="px-1 text-center tabular-nums [overflow-wrap:anywhere]"><CombatValue value={entry.combat?.[key]} /></td>)}
          </tr>)}
        </tbody>
      </table>
    </div>
  </div>
}

export default function App() {
  const [nav, setNav] = useState<'catalog' | 'favorites'>('catalog')
  const [stage, setStage] = useState<Stage | 'Todos'>('Todos')
  const [attribute, setAttribute] = useState<Attribute | 'Todos'>('Todos')
  const [combatFilters, setCombatFilters] = useState<CombatFilters>(emptyCombatFilters)
  const [sort, setSort] = useState('name')
  const [layout, setLayout] = useState<'table' | 'cards'>('table')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState<string[]>([])
  const [panel, setPanel] = useState<Entry | 'about' | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)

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

  const entries = nav === 'favorites' ? digimon.filter(item => favorites.includes(item.name)) : digimon
  const combatFilterActive = Boolean(combatFilters.weak || combatFilters.strong || combatFilters.skillElement || combatFilters.effect)
  const combatFieldMissing = (
    (combatFilters.weak && !entries.some(item => item.combat?.weak !== undefined)) ||
    (combatFilters.strong && !entries.some(item => item.combat?.strong !== undefined)) ||
    (combatFilters.effect && !entries.some(item => item.combat?.[combatFilters.effect as SkillEffect] !== undefined)) ||
    (combatFilters.skillElement && !entries.some(item => skillSlots.some(([slot]) =>
      (!combatFilters.skillSlot || combatFilters.skillSlot === slot) && item.combat?.[slot] !== undefined,
    )))
  )
  const matching = entries.filter(item =>
    (attribute === 'Todos' || item.attribute === attribute) &&
    matchesCombat(item.combat, combatFilters) &&
    normalize(`${item.name} ${item.image || ''} ${item.type}`).includes(normalize(query.trim())),
  )
  const filtered = matching.filter(item => stage === 'Todos' || item.stage === stage)
    .sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name, 'pt-BR') : sort === 'reverse' ? b.name.localeCompare(a.name, 'pt-BR') : digimon.indexOf(a) - digimon.indexOf(b))

  const changeView = (view: typeof nav) => {
    if (view === nav) return
    setNav(view)
    reset()
    window.scrollTo({ top: 0 })
  }
  const toggleFavorite = (name: string) => setFavorites(current => current.includes(name) ? current.filter(item => item !== name) : [...current, name])
  const updateCombat = <Key extends keyof CombatFilters>(key: Key, value: CombatFilters[Key]) => setCombatFilters(previous => ({ ...previous, [key]: value }))
  const reset = () => { setStage('Todos'); setAttribute('Todos'); setCombatFilters(emptyCombatFilters); setQuery(''); setSort('name') }
  const navItems = [
    { key: 'catalog', label: 'Digidex', icon: 'book', action: () => changeView('catalog') },
    { key: 'search', label: 'Buscar', icon: 'search', action: () => searchRef.current?.focus() },
    { key: 'favorites', label: 'Favoritos', icon: 'heart', action: () => changeView('favorites') },
    { key: 'about', label: 'Sobre a Wiki', icon: 'info', action: () => setPanel('about') },
  ] as const

  return <div className="min-h-screen bg-[#0b1d3a] bg-[radial-gradient(ellipse_at_50%_0%,#132d54_0%,#0b1d3a_68%)] text-[#e5f2ff]">
    <header className="relative z-10 border-b border-[#26c5ed] bg-[linear-gradient(180deg,#0d2142,#050f21)] shadow-[0_2px_16px_#00c3ff19]">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-x-4 px-3 py-2 sm:px-5 lg:flex-nowrap lg:justify-start">
        <button onClick={() => changeView('catalog')} aria-label="Super Rumble Wiki — Digidex" className="rounded-md border border-[#245780] bg-[#0a1b34] px-2.5 py-1.5 shadow-[inset_3px_0_0_#35c7fa]"><Brand /></button>
        <div className="hidden items-center gap-2 rounded-md border border-[#493977] bg-[#171938] px-2.5 py-1.5 lg:flex">
          <span className="grid h-8 w-8 place-items-center rounded border border-[#4c4392] bg-[#282354] text-[#bba9ff]"><Icon name="layers" size={17} /></span>
          <div className="font-display font-bold"><span className="block text-sm leading-4 text-[#dbceff]">CATÁLOGO</span><span className="block text-base leading-4 text-white">{digimon.length} Digimon</span></div>
        </div>
        <nav aria-label="Menu principal" className="order-last mt-1.5 flex w-full justify-between gap-1 sm:order-none sm:mt-0 sm:w-auto sm:gap-2">
          {navItems.map(item => <button key={item.key} aria-current={nav === item.key ? 'page' : undefined} onClick={item.action} className={`relative flex min-h-12 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-md border px-1.5 py-1 font-display text-sm leading-tight font-bold uppercase sm:min-h-[54px] sm:min-w-[76px] sm:px-2.5 ${nav === item.key ? `${activeControl} after:absolute after:inset-x-3 after:bottom-0 after:h-px after:bg-[#73e8ff] after:shadow-[0_0_7px_#27cfff]` : 'border-transparent text-[#b9d1ee] hover:border-[#2a527c] hover:bg-[#113052]'}`}><span className="text-[#70c7ff] drop-shadow-[0_0_5px_#198bff]"><Icon name={item.icon} size={19} /></span><span>{item.label}</span></button>)}
        </nav>
        <span aria-label="Idioma: português do Brasil" className="ml-auto rounded border border-[#29496b] bg-[#0b1a32] px-2 py-1 font-mono text-xs font-bold tracking-wider text-[#a8cdee]">PT-BR</span>
      </div>
    </header>

    <main className="mx-auto max-w-[1510px] px-3 pt-5 pb-7 sm:px-7 sm:pt-8 xl:px-16">
      <section aria-labelledby="catalog-title">
        <div className="relative mb-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-l border-[#22628b] bg-[linear-gradient(90deg,#102b4f,#0b203d60_70%,transparent)] px-3 py-3 sm:px-4">
          <span aria-hidden="true" className="absolute top-0 right-3 h-px w-8 bg-[#35a5d1]" />
          <div>
            <p className="font-mono text-xs font-bold tracking-[.13em] text-[#7bcfee]">DIGIMON DATABASE <span className="text-[#74a2c9]">//</span> SUPER RUMBLE</p>
            <h1 id="catalog-title" className="mt-0.5 font-display text-[34px] leading-none font-bold tracking-[.015em] text-[#86e4ff] italic">{nav === 'favorites' ? 'FAVORITOS' : 'DIGIDEX'}</h1>
            <p className="mt-1 text-sm text-[#b5cce6]">{nav === 'favorites' ? 'Os Digimon que você salvou nesta sessão.' : 'Consulte as fichas de Digimon Super Rumble.'}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div role="group" aria-label="Visualização do catálogo" className="flex gap-0.5 rounded-md border border-[#2a527c] bg-[#07172c] p-0.5">
              {([['cards', 'Cards', 'grid'], ['table', 'Tabela', 'table']] as const).map(([value, label, icon]) => <button key={value} type="button" aria-pressed={layout === value} onClick={() => setLayout(value)} className={`inline-flex min-h-11 items-center gap-1.5 rounded border px-2.5 font-display text-sm font-bold uppercase ${layout === value ? activeControl : 'border-transparent text-[#b5cce6] hover:bg-[#122a47]'}`}><Icon name={icon} size={15} />{label}</button>)}
            </div>
            <span className="inline-flex items-center gap-1.5 rounded border border-[#236358] bg-[#0f3136] px-2.5 py-1.5 font-mono text-xs font-bold tracking-[.06em] text-[#8bf8cf]"><span className="h-1.5 w-1.5 rounded-full bg-[#69f4bd] shadow-[0_0_6px_#69f4bd]" /> CATÁLOGO INICIAL</span>
          </div>
        </div>

        <div className="mb-2 flex flex-wrap items-start gap-2" aria-label="Filtros do catálogo">
          <div role="group" aria-label="Type (atributo)" className="flex flex-wrap items-center gap-1 rounded-lg border border-[#275880] bg-[#061327] p-1">
            <span className="px-2 font-display text-sm font-bold uppercase tracking-wider text-[#a7c8e8]">Type</span>
            <button type="button" aria-pressed={attribute === 'Todos'} onClick={() => setAttribute('Todos')} className={`min-h-11 rounded-md border px-2 font-display text-sm font-bold uppercase ${attribute === 'Todos' ? activeControl : 'border-transparent text-[#b9d1ee] hover:bg-[#122a47]'}`}>Todos</button>
            {attributes.map(item => <button title={item.name} key={item.name} aria-label={item.name} aria-pressed={attribute === item.name} onClick={() => setAttribute(item.name)} className={`grid h-11 w-11 place-items-center rounded-md border ${attribute === item.name ? activeControl : 'border-transparent hover:bg-[#122a47]'}`}><AttributeSigil value={item.name} /></button>)}
          </div>
          <div role="group" aria-label="Estágio" className="flex flex-wrap items-center gap-0.5 rounded-lg border border-[#275880] bg-[#061327] p-1">
            <span className="px-2 font-display text-sm font-bold uppercase tracking-wider text-[#a7c8e8]">Estágio</span>
            {(['Todos', ...stages.map(item => item.name)] as const).map(item => <button key={item} aria-pressed={stage === item} onClick={() => setStage(item)} className={`flex min-h-11 items-center gap-1.5 rounded-md border px-1.5 font-display text-sm font-bold uppercase sm:px-2.5 ${stage === item ? activeControl : 'border-transparent text-[#bfd6f1] hover:bg-[#122a47]'}`}>{item}<span className="rounded-full border border-[#2e6589] bg-[#0b2741] px-1.5 font-mono text-xs leading-4 text-[#a5e3fb]">{item === 'Todos' ? matching.length : matching.filter(entry => entry.stage === item).length}</span></button>)}
          </div>
        </div>

        <div role="group" aria-label="Filtros de combate" className="mb-2 grid grid-cols-2 gap-x-2 gap-y-2.5 rounded-lg border border-[#275880] bg-[#07172c] p-2.5 md:grid-cols-5">
          <FilterSelect label="Fraco contra" all="Todos" options={elementOptions} value={combatFilters.weak} onChange={value => updateCombat('weak', value)} />
          <FilterSelect label="Forte contra" all="Todos" options={elementOptions} value={combatFilters.strong} onChange={value => updateCombat('strong', value)} />
          <FilterSelect label="Skill" all="Todas" options={skillSlots} value={combatFilters.skillSlot} onChange={value => updateCombat('skillSlot', value)} />
          <FilterSelect label="Skill elemento" all="Todos" options={elementOptions} value={combatFilters.skillElement} onChange={value => updateCombat('skillElement', value)} />
          <FilterSelect label="Skill effect" all="Todos" options={skillEffects} value={combatFilters.effect} onChange={value => updateCombat('effect', value)} />
          {combatFilters.skillSlot && !combatFilters.skillElement && <p className="col-span-full text-sm text-[#aec8e5]">Selecione um elemento para buscá-lo na habilidade escolhida.</p>}
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="relative flex min-w-0 flex-[1_1_260px] items-center">
            <span className="pointer-events-none absolute left-3 text-[#79cbed]"><Icon name="search" size={17} /></span>
            <input ref={searchRef} aria-label="Buscar Digimon" placeholder="Pesquisar Digimon..." value={query} onChange={event => setQuery(event.target.value)} className="h-11 w-full min-w-0 rounded-md border border-[#2a527c] bg-[#09172b] pr-12 pl-9 text-sm text-[#e5f2ff] placeholder:text-[#98b5d3]" />
            {query ? <button onClick={() => { setQuery(''); searchRef.current?.focus() }} aria-label="Limpar busca" className="absolute right-0 grid h-11 w-11 place-items-center rounded-md text-[#a9cfea]"><Icon name="close" size={16} /></button> : <kbd aria-hidden="true" className="pointer-events-none absolute right-3 hidden rounded border border-[#345477] bg-[#112641] px-1.5 py-0.5 text-xs text-[#b0cde9] sm:block">/</kbd>}
          </div>
          <label className="relative flex min-w-0 flex-[1_1_145px] items-center sm:flex-none">
            <select aria-label="Ordenar catálogo" className={`${control} w-full appearance-none pr-8 font-display uppercase`} value={sort} onChange={event => setSort(event.target.value)}><option value="name">Ordem alfabética</option><option value="reverse">Nome: Z–A</option><option value="index">Nº do catálogo</option></select>
            <span className="pointer-events-none absolute right-2.5 text-[#75cfef]"><Icon name="down" size={15} /></span>
          </label>
          <button onClick={reset} className={`${control} flex-[1_1_auto] font-display uppercase sm:flex-none`}><Icon name="tune" size={16} /> Limpar filtros</button>
        </div>

        <p aria-live="polite" className="my-2 text-sm text-[#aec8e5]"><strong className="text-[#9ce8ff]">{filtered.length}</strong> de {entries.length} Digimon{query.trim() && <> para “{query.trim()}”</>}</p>
        {filtered.length === 0 ? <div className="grid justify-items-center gap-3 rounded-lg border border-[#275880] bg-[#071426] px-4 py-12 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-md border border-[#275880] bg-[#102d4b] text-[#8ae5ff]"><Icon name={nav === 'favorites' && !favorites.length ? 'heart' : 'search'} /></span>
          <h2 className="font-display text-2xl font-bold">{nav === 'favorites' && !favorites.length ? 'Nenhum favorito salvo' : 'Nenhum Digimon encontrado'}</h2>
          <p className="max-w-xl text-sm text-[#aec8e5]">{nav === 'favorites' && !favorites.length ? 'Toque no coração ao lado de um Digimon para salvá-lo.' : combatFilterActive && combatFieldMissing ? 'Ainda não há dados confirmados para um ou mais dos filtros de combate selecionados. Limpe os filtros para voltar a ver as fichas.' : 'Tente outro nome ou remova os filtros.'}</p>
          <button className={control} onClick={nav === 'favorites' && !favorites.length ? () => changeView('catalog') : reset}>{nav === 'favorites' && !favorites.length ? 'Ver catálogo' : 'Limpar filtros'}</button>
        </div> : layout === 'cards' ? <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map(entry => <Card key={entry.name} entry={entry} favorite={favorites.includes(entry.name)} onFavorite={() => toggleFavorite(entry.name)} onOpen={() => setPanel(entry)} />)}
        </div> : <DigimonTable entries={filtered} favorites={favorites} onFavorite={toggleFavorite} onOpen={setPanel} />}
      </section>
      <footer className="mt-6 flex flex-wrap items-center justify-between gap-x-4 border-t border-[#25476c] pt-2 text-sm text-[#a3bedb]"><span>Super Rumble Wiki · Projeto de fãs, não oficial.</span><button onClick={() => window.scrollTo({ top: 0 })} className="inline-flex min-h-11 items-center gap-2 rounded-md font-bold text-[#85ddfb]"><Icon name="up" size={16} /> Voltar ao topo</button></footer>
    </main>

    <dialog ref={dialog} aria-labelledby="dialog-title" onClose={() => setPanel(null)} onClick={event => { if (event.target === dialog.current) setPanel(null) }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[540px] overflow-auto rounded-xl border border-[#3a7da9] bg-[#091a31] p-0 text-[#e5f2ff] shadow-[0_0_40px_#16a4ed35] backdrop:bg-[#040b1bd9]">
      {panel && <div className="relative">
        <button autoFocus onClick={() => setPanel(null)} aria-label="Fechar janela" className={`${control} absolute top-3 right-3 z-10 h-11 w-11 !px-0`}><Icon name="close" /></button>
        {panel === 'about' ? <div className="space-y-4 p-6 pt-8 sm:p-8">
          <p className="font-mono text-xs font-bold tracking-[.14em] text-[#81d8f6]">PROJETO DE FÃS</p><h2 id="dialog-title" className="font-display text-3xl font-bold">Sobre a Wiki</h2>
          <p className="text-sm leading-6 text-[#c6dcf1]">A Super Rumble Wiki é um guia não oficial em português. Esta versão reúne uma seleção inicial de {digimon.length} fichas e ainda não cobre todo o elenco do jogo.</p>
          <p className="text-sm leading-6 text-[#c6dcf1]">As fichas descrevem as espécies e suas linhas conhecidas na franquia. Requisitos, disponibilidade e ramificações específicas de Super Rumble ainda precisam de confirmação. Os favoritos ficam disponíveis apenas nesta sessão.</p>
          <a href="https://digi-api.com/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-bold text-[#88dfff]">Imagens do catálogo: Digi-API <Icon name="external" size={16} /></a>
        </div> : <>
          <div className="grid h-[210px] place-items-center border-b border-[#244a72] bg-[radial-gradient(circle,#284e72,#0b1b31_70%)]"><Art key={panel.name} entry={panel} className="h-[170px] w-4/5 object-contain drop-shadow-[0_7px_5px_#040b1d88]" /></div>
          <div className="space-y-4 p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2"><div><span className="font-mono text-sm font-bold text-[#9ec8e9]">{number(panel)}</span><h2 id="dialog-title" className="font-display text-3xl font-bold">{panel.name}</h2></div><button aria-pressed={favorites.includes(panel.name)} onClick={() => toggleFavorite(panel.name)} className={control}><Icon name="heart" size={17} filled={favorites.includes(panel.name)} />{favorites.includes(panel.name) ? 'Salvo' : 'Favoritar'}</button></div>
            <div className="flex flex-wrap items-center gap-2"><Badge value={panel.stage} kind="stage" /><Badge value={panel.attribute} kind="attribute" /><span className="text-sm font-semibold text-[#b5cce6]">{panel.type}</span></div>
            <p className="text-sm leading-6 text-[#c6dcf1]">{panel.description}</p>
            <div className="border-t border-[#244a72] pt-4">
              <h3 className="font-display text-lg font-bold">Linha evolutiva de referência</h3>
              <p className="mt-1 text-sm text-[#b5cce6]">Referência da franquia, não um guia de evolução no jogo.</p>
              <div className="mt-2 flex flex-wrap items-center gap-1">
                {(lines.find(line => line.includes(panel.name)) || []).map((name, index) => <span key={name} className="inline-flex items-center gap-1">{index > 0 && <Icon name="chevron" size={14} />}<button aria-current={name === panel.name ? 'true' : undefined} className={`${control} ${name === panel.name ? activeControl : ''}`} onClick={() => { const entry = digimon.find(item => item.name === name); if (entry) { setPanel(entry); dialog.current?.scrollTo({ top: 0 }) } }}>{name}</button></span>)}
                {!lines.some(line => line.includes(panel.name)) && <p className="text-sm text-[#b5cce6]">Linha ainda não cadastrada.</p>}
              </div>
            </div>
          </div>
        </>}
      </div>}
    </dialog>
  </div>
}
