
import { create } from 'zustand'
import type { Product } from './products'
type CartItem = { id:string; title:string; price:number; qty:number; size?:string }
type State = { items:CartItem[]; add:(p:Product, size?:string)=>void; remove:(id:string)=>void; clear:()=>void }
export const useCart = create<State>((set)=> ({
  items:[],
  add:(p,size)=>set(s=>{
    const i=s.items.findIndex(x=>x.id===p.id && x.size===size)
    if(i>=0){ const items=[...s.items]; items[i]={...items[i], qty:items[i].qty+1}; return {items} }
    return {items:[...s.items, {id:p.id,title:p.title,price:p.price,qty:1,size}]}
  }),
  remove:(id)=>set(s=>({items:s.items.filter(i=>i.id!==id)})),
  clear:()=>set({items:[]})
}))
