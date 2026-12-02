import type { ProductRow } from '../types'

/**
 * Battery of demo rows used to populate the grid.
 * Some rows already have a brand/category selected and some are empty,
 * so the selector cells show both states. `supplier` is always empty because
 * its options endpoint returns no data.
 */
export const mockRows: ProductRow[] = [
  { id: 1, name: 'Teclado mecánico', brand: 'acme', category: 'electronics', supplier: null, price: 89.9, stock: 42 },
  { id: 2, name: 'Monitor 27"', brand: 'globex', category: 'electronics', supplier: null, price: 249, stock: 18 },
  { id: 3, name: 'Silla ergonómica', brand: 'initech', category: 'office', supplier: null, price: 159.5, stock: 27 },
  { id: 4, name: 'Lámpara de escritorio', brand: null, category: 'home', supplier: null, price: 34.99, stock: 63 },
  { id: 5, name: 'Mouse inalámbrico', brand: 'acme', category: 'electronics', supplier: null, price: 29.5, stock: 120 },
  { id: 6, name: 'Escritorio plegable', brand: null, category: 'office', supplier: null, price: 199, stock: 12 },
  { id: 7, name: 'Auriculares Bluetooth', brand: 'globex', category: 'electronics', supplier: null, price: 79.9, stock: 35 },
  { id: 8, name: 'Cafetera de cápsulas', brand: 'umbrella', category: 'home', supplier: null, price: 59, stock: 24 },
  { id: 9, name: 'Pelota de fútbol', brand: null, category: 'sports', supplier: null, price: 24.9, stock: 80 },
  { id: 10, name: 'Set de pesas 20 kg', brand: 'umbrella', category: 'sports', supplier: null, price: 149, stock: 9 },
]
