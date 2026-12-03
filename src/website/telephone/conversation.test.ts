import { describe, expect, it } from 'vitest';
import { artworkScale, clampScale, conversationReducer, messages, replies, scaleLabel, shouldReduceMotion } from './conversation';
import type { ReplyId } from './conversation';

describe('the telephone conversation', () => {
  it('answers, follows every authored reply, hangs up and starts again', () => {
    let state = conversationReducer('closed', { type: 'answer' });
    expect(state).toBe('greeting');
    for (const reply of replies) {
      state = conversationReducer(state, { type: 'reply', reply: reply.id });
      expect(state).toBe(reply.id);
      expect(messages[reply.id].body).not.toBe('');
    }
    expect(conversationReducer(state, { type: 'answer' })).toBe(state);
    state = conversationReducer(state, { type: 'hang-up' });
    expect(state).toBe('closed');
    expect(conversationReducer(state, { type: 'answer' })).toBe('greeting');
  });

  it('ignores stale or unknown replies', () => {
    expect(conversationReducer('closed', { type: 'reply', reply: 'lost' })).toBe('closed');
    expect(conversationReducer('looking', { type: 'reply', reply: 'unknown' as ReplyId })).toBe('looking');
    expect(conversationReducer('closed', { type: 'hang-up' })).toBe('closed');
  });
});

describe('artwork scale', () => {
  it.each([
    [0, 'Slightly', 1], [1, 'Quite', 1.003], [59, 'Quite', 1.177],
    [60, 'Very', 1.18], [100, 'Very', 1.3],
  ])('keeps the approved label and transform at %s', (value, label, factor) => {
    expect(scaleLabel(value)).toBe(label);
    expect(artworkScale(value)).toBeCloseTo(factor);
  });

  it('bounds invalid values before they reach the image or accessible value', () => {
    expect(clampScale(-20)).toBe(0);
    expect(clampScale(150)).toBe(100);
    for (const value of [NaN, Infinity, -Infinity]) {
      expect(clampScale(value)).toBe(0);
      expect(artworkScale(value)).toBe(1);
      expect(scaleLabel(value)).toBe('Slightly');
    }
  });
});

describe('motion policy', () => {
  it.each([
    [false, false, false], [false, true, true], [true, false, true], [true, true, true],
  ])('respects system=%s and manual=%s', (system, manual, expected) => {
    expect(shouldReduceMotion(system, manual)).toBe(expected);
  });
});
