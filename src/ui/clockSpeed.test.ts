import { describe, expect, it } from 'vitest';
import { frequencyText, nextHalfPeriod } from './clockSpeed';

describe('the clock control in the run bar', () => {
  it('steps the half period up and down, and stops at the ends', () => {
    expect(nextHalfPeriod(1, 1)).toBe(1.5);
    expect(nextHalfPeriod(1, -1)).toBe(0.5);
    expect(nextHalfPeriod(0.5, -1)).toBe(0.5);
    expect(nextHalfPeriod(100, 1)).toBe(100);
    expect(nextHalfPeriod(7, 1)).toBe(8); // a value typed in the properties panel
    expect(nextHalfPeriod(7, -1)).toBe(6);
  });

  it('shows the frequency for ns and s, and nothing without a unit', () => {
    expect(frequencyText(2, 'ns')).toBe('f = 500 MHz');
    expect(frequencyText(20, 'ns')).toBe('f = 50 MHz');
    expect(frequencyText(1, 's')).toBe('f = 1 Hz');
    expect(frequencyText(2, 'none')).toBeNull();
  });
});
