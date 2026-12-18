// Dados iniciais extraídos de src/App.tsx (lista 'digimon' e 'lines').
export type DigimonSeed = { name: string; image?: string; stage: string; attribute: string; type: string; color: string; description: string }
export const digimonSeed: DigimonSeed[] = [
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

export const evolutionLines: string[][] = [
  ['Agumon', 'Greymon', 'MetalGreymon', 'WarGreymon'], ['Gabumon', 'Garurumon', 'WereGarurumon', 'MetalGarurumon'], ['Patamon', 'Angemon'], ['Gatomon', 'Angewomon']
]
