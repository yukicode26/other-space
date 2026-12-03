export const artists = [
  { id: 'ada-moss', name: 'Ada Moss', discipline: 'Objects with other plans', line: 'A chair is a chair. Until it isn’t.', bio: 'Ada gives familiar objects unfamiliar jobs. Her imagined sculptures play with size, balance and the quiet rules we follow without noticing.', exhibition: 'please-hold' },
  { id: 'remy-noon', name: 'Remy Noon', discipline: 'Words that answer back', line: 'Please leave a message for your expectations.', bio: 'Remy writes small encounters that take a wrong turn on purpose. The three replies in Please Hold make space for curiosity, pauses and being a little lost.', exhibition: 'please-hold' },
  { id: 'june-vale', name: 'June Vale', discipline: 'Weather, on loan', line: 'Some things grow when you stop holding them.', bio: 'June imagines tools for things we cannot own. In Borrowed Weather, a watering can becomes a hopeful, slightly useless machine for keeping the sky.', exhibition: 'borrowed-weather' },
] as const;
export const exhibitions = [
  { slug: 'please-hold', title: 'Please Hold', dates: '12 Feb — 28 Mar 2027', artists: ['ada-moss', 'remy-noon'], artwork: 'telephone', description: 'Everyday objects. Very unusual behaviour. The familiar takes a small holiday from itself.' },
  { slug: 'borrowed-weather', title: 'Borrowed Weather', dates: '20 Feb — 11 Apr 2027', artists: ['june-vale'], artwork: 'weather', description: 'An exhibition about keeping things that were never ours. Starting with a small piece of sky.' },
] as const;
export const interactiveArtworks = [
  { id: 'telephone', title: 'Please Hold', exhibition: 'please-hold' },
  { id: 'weather', title: 'Borrowed Weather', exhibition: 'borrowed-weather' },
] as const;
export function exhibitionForSlug(slug?: string) { return exhibitions.find(exhibition => exhibition.slug === slug); }
export function routeTitle(path: string) {
  if (path === '/') return 'OTHER SPACE — A little out of the ordinary';
  const exhibition = exhibitionForSlug(path.match(/^\/exhibitions\/([^/]+)\/?$/)?.[1]);
  if (exhibition) return `${exhibition.title} — OTHER SPACE`;
  const names: Record<string, string> = { '/exhibitions': 'Current exhibitions', '/artists': 'Artists', '/artworks': 'Interactive artworks', '/about': 'About', '/visit': 'Visit' };
  return `${names[path.replace(/\/$/, '')] ?? 'Wrong number'} — OTHER SPACE`;
}

export function hashTarget(hash: string) {
  try { return decodeURIComponent(hash.replace(/^#/, '')); } catch { return ''; }
}
