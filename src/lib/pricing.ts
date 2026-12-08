/** Precios de referencia mostrados en la web. Edita aquí los valores; el texto está en las traducciones (`{price}`). */
export const PRICE_FROM = {
  homes: { amount: 7, currency: 'EUR', unit: 'm²' },
}

export const formatPrice = (template: string, price: { amount: number }) =>
  template.replace('{price}', price.amount.toLocaleString('es-ES'))
