export const messages = {
  greeting: {
    title: 'Hello, stranger.',
    body: 'You have reached the Department of Unreasonable Possibilities. How can we misdirect you?',
    tag: 'The line is open.',
  },
  lost: {
    title: 'Good. Stay lost.',
    body: 'Take the next left at the impossible. If you reach the sensible, you have gone too far.',
    tag: 'There is no wrong turn.',
  },
  looking: {
    title: 'Looking is enough.',
    body: 'No right answers. No dress code. Just you, a very large telephone, and a very small chair.',
    tag: 'Please do not sit on the telephone.',
  },
  surprise: {
    title: 'A message for you.',
    body: 'The ordinary called. It would like a day off. We said yes.',
    tag: 'See what happens next.',
  },
} as const;

export const replies = [
  { id: 'lost', label: 'I got lost' },
  { id: 'looking', label: 'Just looking' },
  { id: 'surprise', label: 'Surprise me' },
] as const;

export type ReplyId = (typeof replies)[number]['id'];
export type Conversation = 'closed' | keyof typeof messages;
export type ConversationAction =
  | { type: 'answer' }
  | { type: 'hang-up' }
  | { type: 'reply'; reply: ReplyId };

export function conversationReducer(state: Conversation, action: ConversationAction): Conversation {
  switch (action.type) {
    case 'answer':
      return state === 'closed' ? 'greeting' : state;
    case 'hang-up':
      return 'closed';
    case 'reply':
      return state !== 'closed' && replies.some(reply => reply.id === action.reply)
        ? action.reply
        : state;
  }
}

export function clampScale(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;
}

export function scaleLabel(value: number): string {
  const scale = clampScale(value);
  return scale === 0 ? 'Slightly' : scale < 60 ? 'Quite' : 'Very';
}

export function artworkScale(value: number): number {
  return 1 + clampScale(value) * 0.003;
}

export function shouldReduceMotion(system: boolean, manual: boolean): boolean {
  return system || manual;
}
