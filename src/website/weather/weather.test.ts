import { describe, expect, it } from 'vitest';
import { clampWind, cloudPosition, initialWeather, weatherReducer, windLabel } from './weather';
describe('Borrowed Weather choices', () => {
  it('releases without erasing the chosen wind', () => {
    const windy = weatherReducer(initialWeather, { type: 'wind', value: 75 });
    expect(weatherReducer(windy, { type: 'release' })).toEqual({ released: true, wind: 75 });
  });
  it('returns to a calm, held cloud after every interaction', () => {
    expect(weatherReducer({ released: true, wind: -100 }, { type: 'return' })).toEqual(initialWeather);
  });
  it('keeps repeated release and return reversible', () => {
    let state = initialWeather;
    for (let i = 0; i < 20; i++) {
      state = weatherReducer(state, { type: 'release' });
      state = weatherReducer(state, { type: 'return' });
    }
    expect(state).toEqual(initialWeather);
  });
  it('bounds invalid and extreme wind inputs', () => {
    expect([NaN, Infinity, -Infinity, 900, -900].map(clampWind)).toEqual([0, 0, 0, 100, -100]);
    expect(weatherReducer(initialWeather, { type: 'wind', value: NaN }).wind).toBe(0);
  });
  it('describes the direction without depending on colour or movement', () => {
    expect(windLabel(0)).toBe('A moment of calm');
    expect(windLabel(-65)).toBe('65% west');
    expect(windLabel(100)).toBe('100% east');
  });
  it('keeps all cloud positions within the composition', () => {
    for (const released of [false, true]) for (const wind of [-100, 0, 100]) {
      const point = cloudPosition({ released, wind });
      expect(point.x).toBeGreaterThanOrEqual(-15);
      expect(point.x).toBeLessThanOrEqual(15);
      expect(point.y).toBe(released ? -18 : 0);
    }
  });
});
