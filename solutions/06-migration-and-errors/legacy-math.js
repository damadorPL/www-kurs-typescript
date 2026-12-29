// @ts-check

/**
 * Oblicza cenę brutto z kwoty netto i stawki VAT (w procentach).
 * @param {number} net
 * @param {number} vatPercent
 * @returns {number}
 */
export function calculateGross(net, vatPercent) {
  // Uwaga: w realnych rozliczeniach finansowych licz na liczbach całkowitych (groszach/centach), aby uniknąć błędów zaokrągleń IEEE-754.
  return Math.round(net * (1 + vatPercent / 100) * 100) / 100
}
