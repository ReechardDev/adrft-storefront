
export type Product = {
  id: string; slug: string; title: string; price: number; images: string[];
  sizes: ('XS'|'S'|'M'|'L'|'XL'|'XXL')[]; category: string; description: string; featured?: boolean;
};
export const products: Product[] = [
  { id:'p-adrft-001', slug:'adrft-classic-tee', title:'ADRFT Classic Tee', price:220, images:['/mock/tee1.svg'], sizes:['S','M','L','XL'], category:'tshirts', description:'Premium 220gsm cotton. Relaxed fit. Screen-printed graphic.', featured:true },
  { id:'p-adrft-002', slug:'ethos-type-tee', title:'ETHOS Type Tee', price:240, images:['/mock/tee2.svg'], sizes:['S','M','L','XL','XXL'], category:'tshirts', description:'Bold typographic front print. Heavyweight cotton.', featured:true },
  { id:'p-adrft-003', slug:'drftr-slate-tee', title:'DRFTR Slate Tee', price:230, images:['/mock/tee3.svg'], sizes:['M','L','XL'], category:'tshirts', description:'Minimal branding. Clean silhouette. Everyday essential.' }
];
export function getProductBySlug(slug: string){ return products.find(p => p.slug === slug) }
export function getProductsByCategory(category?: string){ return category ? products.filter(p=>p.category===category) : products }
