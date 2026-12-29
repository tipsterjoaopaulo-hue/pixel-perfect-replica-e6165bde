import { createServerFn } from '@tanstack/react-start';
import { buildOrder, orderSchema, whatsappUrl } from './order';
export const prepareOrder = createServerFn({ method: 'POST' }).inputValidator(orderSchema).handler(({ data }) => { const message = buildOrder(data); return { message, url: whatsappUrl(message) }; });
