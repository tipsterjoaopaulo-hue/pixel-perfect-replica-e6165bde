import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { BagItem } from '@/lib/order';
import { itemSchema } from '@/lib/order';
import { MAX_QUANTITY } from '@/data/config';
const Context = createContext<null | { items: BagItem[]; favorites: string[]; bagOpen: boolean; setBagOpen: (v: boolean) => void; ready: boolean; add: (item: BagItem) => void; update: (index: number, quantity: number) => void; remove: (index: number) => void; toggle: (id: string) => void }>(null);
export function StoreProvider({children}: {children: ReactNode}) {
 const [items,setItems] = useState<BagItem[]>([]); const [favorites,setFavorites] = useState<string[]>([]); const [bagOpen,setBagOpen] = useState(false); const [ready,setReady] = useState(false);
 useEffect(() => setReady(true), []);
 return <Context.Provider value={{items,favorites,bagOpen,setBagOpen,ready,add(item) { const valid=itemSchema.parse(item); setItems(prev=> { const found=prev.find(p=>p.productId===valid.productId && p.size===valid.size); return found ? prev.map(p=>p===found ? {...p,quantity:Math.min(MAX_QUANTITY,p.quantity+valid.quantity)} : p) : [...prev,valid]; }); setBagOpen(true); },update(index,quantity) { if(Number.isInteger(quantity) && quantity>=1 && quantity<=MAX_QUANTITY) setItems(prev=>prev.map((p,i)=>i===index?{...p,quantity}:p)); },remove(index) { setItems(prev=>prev.filter((_,i)=>i!==index)); },toggle(id) { setFavorites(prev=>prev.includes(id)?prev.filter(p=>p!==id):[...prev,id]); }}}>{children}</Context.Provider>;
}
export function useStore() { const store=useContext(Context); if(!store) throw new Error('StoreProvider ausente'); return store; }
