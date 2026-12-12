/** The clock control in the run bar (the lecturer's review, 12.12): its steps and its frequency text. */

/** Half periods offered by − and + next to the clock (in the circuit's time unit). */
export const HALF_PERIODS = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 15, 20, 25, 30, 40, 50, 100];

/** The next half period up (dir = 1) or down (dir = -1) from the current one. */
export function nextHalfPeriod(current: number, dir: 1 | -1): number {
  if (dir === 1) return HALF_PERIODS.find((h) => h > current + 1e-9) ?? current;
  return [...HALF_PERIODS].reverse().find((h) => h < current - 1e-9) ?? current;
}

/** "f = 50 MHz" for a period in ns or s; nothing without a unit. */
export function frequencyText(period: number, unit: string): string | null {
  if (period <= 0 || unit === 'none') return null;
  const hz = unit === 'ns' ? 1e9 / period : 1 / period;
  const [v, u] = hz >= 1e9 ? [hz / 1e9, 'GHz'] : hz >= 1e6 ? [hz / 1e6, 'MHz'] : hz >= 1e3 ? [hz / 1e3, 'kHz'] : [hz, 'Hz'];
  return `f = ${Number(v.toPrecision(3))} ${u}`;
}
