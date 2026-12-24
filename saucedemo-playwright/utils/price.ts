/** Turns text such as "Item total: $39.98" into 39.98 */
export function toAmount(text: string): number {
  const match = text.match(/\$(\d+(\.\d+)?)/);
  if (!match) throw new Error(`No price found in "${text}"`);
  return Number(match[1]);
}
