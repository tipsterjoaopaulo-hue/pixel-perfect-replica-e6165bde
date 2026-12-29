export const categories = ['Lançamentos', 'Clubes brasileiros', 'Europa', 'Seleções', 'Retrô'] as const;
export const audiences = ['Masculino', 'Feminino', 'Infantil'] as const;
export const sizes = ['P', 'M', 'G', 'GG', 'GGG'] as const;
export type Product = { id: string; name: string; team: string; season: string; type: 'Casa' | 'Fora' | 'Terceira'; version: 'Torcedor' | 'Jogador'; category: typeof categories[number]; audience: typeof audiences[number]; newRelease: boolean; image: string };
// Catálogo de exemplo. Substitua os dados e preencha image com a URL da foto real.
export const products: Product[] = [
  { id:'brasil-2026', name:'Brasil 2026', team:'Brasil', season:'2026', type:'Casa', version:'Torcedor', category:'Seleções', audience:'Masculino', newRelease:true, image:'' },
  { id:'fortaleza', name:'Fortaleza Casa', team:'Fortaleza', season:'A confirmar', type:'Casa', version:'Torcedor', category:'Clubes brasileiros', audience:'Masculino', newRelease:true, image:'' },
  { id:'ceara', name:'Ceará Casa', team:'Ceará', season:'A confirmar', type:'Casa', version:'Torcedor', category:'Clubes brasileiros', audience:'Feminino', newRelease:true, image:'' },
  { id:'flamengo', name:'Flamengo Casa', team:'Flamengo', season:'A confirmar', type:'Casa', version:'Torcedor', category:'Clubes brasileiros', audience:'Masculino', newRelease:true, image:'' },
  { id:'corinthians', name:'Corinthians Casa', team:'Corinthians', season:'A confirmar', type:'Casa', version:'Torcedor', category:'Clubes brasileiros', audience:'Infantil', newRelease:false, image:'' },
  { id:'palmeiras', name:'Palmeiras Casa', team:'Palmeiras', season:'A confirmar', type:'Casa', version:'Torcedor', category:'Clubes brasileiros', audience:'Feminino', newRelease:false, image:'' },
  { id:'sao-paulo', name:'São Paulo Casa', team:'São Paulo', season:'A confirmar', type:'Casa', version:'Torcedor', category:'Clubes brasileiros', audience:'Masculino', newRelease:false, image:'' },
  { id:'vasco', name:'Vasco Retrô', team:'Vasco', season:'A confirmar', type:'Casa', version:'Torcedor', category:'Retrô', audience:'Masculino', newRelease:false, image:'' },
  { id:'real-madrid', name:'Real Madrid Casa', team:'Real Madrid', season:'A confirmar', type:'Casa', version:'Jogador', category:'Europa', audience:'Masculino', newRelease:true, image:'' },
  { id:'barcelona', name:'Barcelona Casa', team:'Barcelona', season:'A confirmar', type:'Casa', version:'Torcedor', category:'Europa', audience:'Feminino', newRelease:false, image:'' },
  { id:'manchester-city', name:'Manchester City Fora', team:'Manchester City', season:'A confirmar', type:'Fora', version:'Torcedor', category:'Europa', audience:'Infantil', newRelease:false, image:'' },
  { id:'psg', name:'PSG Terceira', team:'PSG', season:'A confirmar', type:'Terceira', version:'Torcedor', category:'Europa', audience:'Masculino', newRelease:false, image:'' },
];
