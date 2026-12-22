import { Bi, BookId, FeedItem } from '../types';
import { katha } from './katha';
import { gita } from './gita';
import { gitaTotal } from './gitaText';

// Every text in the app. To add one: build its feed (see gita.ts) and add it here.
export type Book = { id: BookId; title: Bi; sub: Bi; total: number; items: FeedItem[] };

export const books: Book[] = [
  {
    id: 'katha',
    title: { hi: 'कठ उपनिषद्', en: 'Katha Upanishad' },
    sub: { hi: 'एक बालक मृत्यु से पूछता है: मरने के बाद क्या बचता है?', en: 'A boy asks Death what remains when a person dies.' },
    total: 119,
    items: katha,
  },
  {
    id: 'gita',
    title: { hi: 'भगवद्गीता', en: 'Bhagavad Gita' },
    sub: { hi: 'युद्ध के मैदान में एक योद्धा रुक जाता है, और उसका सारथी बोलता है।', en: 'A warrior stops on the battlefield, and his charioteer speaks.' },
    total: gitaTotal,
    items: gita,
  },
];
export const bookOf = (id: BookId): Book => books.find((b) => b.id === id) || books[0];
