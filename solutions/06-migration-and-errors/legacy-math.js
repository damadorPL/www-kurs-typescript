// @ts-check

/**
 * Oblicza cenę brutto z kwoty netto i stawki VAT (w procentach).
 * @param {number} net
 * @param {number} vatPercent
 * @returns {number}
 */
export function calculateGross(net, vatPercent) {
  return Math.round(net * (1 + vatPercent / 100) * 100) / 100
}
