/** Lo que las variantes del learning hub necesitan de cada artículo (serializable: viaja del server al cliente). */
export type HubPost = {
  slug: string;
  h1: string;
  description: string;
  category: string;
  date: string;
  dateLabel: string;
  readingMinutes: number;
  cover: string;
};

export const HUB_BASE = '/learning-hub';
