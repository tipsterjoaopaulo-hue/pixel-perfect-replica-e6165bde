import { z } from 'zod';
import { products, sizes } from '@/data/products';
import { MAX_QUANTITY, WHATSAPP_NUMBER } from '@/data/config';
export const itemSchema = z.object({ productId: z.string().refine(id => products.some(p => p.id === id), 'Peça inválida'), size: z.enum(sizes), quantity: z.number().int().min(1).max(MAX_QUANTITY) });
export type BagItem = z.infer<typeof itemSchema>;
const singleLine = (s: string) => s.replace(/[\r\n\u2028\u2029\x00-\x1f\x7f]+/g, ' ').trim();
export const orderSchema = z.object({ items: z.array(itemSchema).min(1).max(60), name: z.string().max(80).transform(singleLine), note: z.string().max(300).transform(singleLine) }).superRefine((order, ctx) => {
  const totals = new Map<string, number>();
  for (const item of order.items) { const key = `${item.productId}:${item.size}`; const total = (totals.get(key) ?? 0) + item.quantity; totals.set(key,total); if(total > MAX_QUANTITY) ctx.addIssue({ code:'custom', message:'Máximo de 10 unidades por peça e tamanho.' }); }
});
export function buildOrder(input: unknown) {
  const order = orderSchema.parse(input);
  return ['Olá, Só Mantos BR! Gostaria de confirmar este pedido:', '', ...order.items.map(item => { const product = products.find(p => p.id === item.productId)!; return `• ${product.name} | ${product.version} | Tamanho ${item.size} | Quantidade: ${item.quantity}`; }), '', ...(order.name ? [`Nome: ${order.name}`] : []), ...(order.note ? [`Observação: ${order.note}`] : []), 'Valores e disponibilidade a confirmar.'].join('\n');
}
export function whatsappUrl(message: string, number = WHATSAPP_NUMBER) { return /^[1-9]\d{9,14}$/.test(number) ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null; }
