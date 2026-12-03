export type WeatherState = { released: boolean; wind: number };
export type WeatherAction = { type: 'release' } | { type: 'return' } | { type: 'wind'; value: number };
export const initialWeather: WeatherState = { released: false, wind: 0 };
export function clampWind(value: number) {
  return Number.isFinite(value) ? Math.max(-100, Math.min(100, value)) : 0;
}
export function weatherReducer(state: WeatherState, action: WeatherAction): WeatherState {
  switch (action.type) {
    case 'release': return { ...state, released: true };
    case 'return': return initialWeather;
    case 'wind': return { ...state, wind: clampWind(action.value) };
  }
}
export function windLabel(value: number) {
  const wind = clampWind(value);
  return wind === 0 ? 'A moment of calm' : `${Math.abs(wind)}% ${wind < 0 ? 'west' : 'east'}`;
}
export function cloudPosition(state: WeatherState) {
  return { x: (state.wind / 100) * (state.released ? 15 : 3), y: state.released ? -18 : 0 };
}
