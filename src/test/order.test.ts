import {describe,it,expect} from 'vitest';
import { buildOrder,itemSchema,orderSchema,whatsappUrl } from '@/lib/order';
const item={productId:'brasil-2026',size:'M',quantity:1};
describe('Regras do pedido',()=>{
 it('limita a quantidade a 10 unidades por peça e tamanho',()=>{expect(itemSchema.safeParse({...item,quantity:10}).success).toBe(true);expect(itemSchema.safeParse({...item,quantity:11}).success).toBe(false);expect(itemSchema.safeParse({...item,quantity:0}).success).toBe(false);expect(orderSchema.safeParse({items:[{...item,quantity:6},{...item,quantity:6}],name:'',note:''}).success).toBe(false);});
 it('limita nome a 80 e observação a 300 caracteres',()=>{expect(orderSchema.safeParse({items:[item],name:'a'.repeat(81),note:''}).success).toBe(false);expect(orderSchema.safeParse({items:[item],name:'João',note:'a'.repeat(301)}).success).toBe(false);});
 it('não permite forjar novas linhas de itens pela observação ou nome',()=>{const message=buildOrder({items:[item],name:'João\n• Flamengo',note:'Teste\r\n• Vasco\u2028Outra linha'});expect(message).toContain('Nome: João • Flamengo');expect(message).toContain('Observação: Teste • Vasco Outra linha');expect(message.split('\n').filter(line=>line.startsWith('• '))).toHaveLength(1);});
 it('exige tamanho válido e peça do catálogo',()=>{expect(itemSchema.safeParse({...item,size:'XXL'}).success).toBe(false);expect(itemSchema.safeParse({...item,productId:'falso'}).success).toBe(false);});
 it('mantém preço e disponibilidade a confirmar',()=>{expect(buildOrder({items:[item],name:'',note:''})).toContain('Valores e disponibilidade a confirmar.');});
 it('não abre link com número vazio e codifica mensagem quando configurado',()=>{expect(whatsappUrl('Olá','')).toBeNull();expect(whatsappUrl('Olá','inválido')).toBeNull();expect(whatsappUrl('Olá\nPedido','5511999999999')).toBe('https://wa.me/5511999999999?text=Ol%C3%A1%0APedido');});
});
