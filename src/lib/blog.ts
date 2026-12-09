import type { ComponentType } from 'react';
import type { PostMeta } from './blog-types';
import * as guia from '@/content/blog/guia-ia-pymes-venezuela';
import * as costos from '@/content/blog/cuanto-cuesta-automatizar-ia-whatsapp';
import * as pagoMovil from '@/content/blog/automatizar-whatsapp-pago-movil-bcv';
import * as crm from '@/content/blog/ia-sin-cambiar-crm-n8n';
import * as appVsApi from '@/content/blog/whatsapp-business-app-vs-api-ia';
import * as n8nVs from '@/content/blog/n8n-vs-make-zapier-pymes';

export type { PostMeta };
export type Post = { meta: PostMeta; Body: ComponentType };

/** Registro estático de artículos (orden: pilar primero, luego más recientes). Para publicar uno nuevo: crea el archivo y añádelo aquí. */
export const POSTS: Post[] = [guia, costos, pagoMovil, crm, appVsApi, n8nVs].map((m) => ({
  meta: m.meta,
  Body: m.default,
}));

export const getPost = (slug: string) => POSTS.find((p) => p.meta.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-VE', { day: 'numeric', month: 'long', year: 'numeric' });
