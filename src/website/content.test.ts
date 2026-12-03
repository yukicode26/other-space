import { describe, expect, it } from 'vitest';
import { artists, exhibitions, exhibitionForSlug, interactiveArtworks, hashTarget, routeTitle } from './content';
describe('approved fictional programme', () => {
  it('handles malformed hashes without crashing navigation', () => { expect(hashTarget('#june-vale')).toBe('june-vale'); expect(hashTarget('#%')).toBe(''); });
  it('retains exactly two exhibitions, three artists and two interactive works', () => {
    expect(exhibitions).toHaveLength(2); expect(artists).toHaveLength(3); expect(interactiveArtworks).toHaveLength(2);
    expect(new Set(artists.map(artist => artist.id)).size).toBe(3);
  });
  it('links every artist and work to a real exhibition record', () => {
    for (const artist of artists) expect(exhibitionForSlug(artist.exhibition)).toBeDefined();
    for (const work of interactiveArtworks) expect(exhibitionForSlug(work.exhibition)?.artwork).toBe(work.id);
    for (const exhibition of exhibitions) for (const id of exhibition.artists) expect(artists.some(artist => artist.id === id)).toBe(true);
  });
  it('does not substitute an exhibition for an unknown slug', () => { expect(exhibitionForSlug('invented')).toBeUndefined(); expect(exhibitionForSlug()).toBeUndefined(); });
  it('sets useful titles for direct routes and not found pages', () => {
    expect(routeTitle('/')).toContain('A little out');
    expect(routeTitle('/exhibitions/please-hold')).toBe('Please Hold — OTHER SPACE');
    expect(routeTitle('/exhibitions/borrowed-weather/')).toBe('Borrowed Weather — OTHER SPACE');
    expect(routeTitle('/artists/')).toBe('Artists — OTHER SPACE');
    expect(routeTitle('/exhibitions/unknown')).toBe('Wrong number — OTHER SPACE');
    for (const path of ['/exhibitions', '/artworks', '/about', '/visit']) expect(routeTitle(path)).not.toContain('Wrong number');
  });
});
