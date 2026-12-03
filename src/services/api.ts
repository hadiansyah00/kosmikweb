import { MOCK_ARTICLES } from '../data/articles';
import { MOCK_PROJECTS } from '../data/projects';
import type { Article, ArticleType, ContactPayload, ContactResponse, Project } from '../types';

/**
 * Abstraksi API siap backend Rust (Axum).
 * Ubah VITE_USE_MOCK=false dan atur VITE_API_URL di .env untuk menyambungkan ke server Rust Axum.
 */
const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

export const API_CONFIG = {
  baseUrl: env.VITE_API_URL || 'http://127.0.0.1:3000/api/v1',
  useMock: env.VITE_USE_MOCK !== 'false',
} as const;

async function fetchJson<T>(endpoint: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_CONFIG.baseUrl}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    throw new Error(`Permintaan API gagal (${response.status}): ${response.statusText}`);
  }

  return (await response.json()) as T;
}

export const api = {
  async getProjects(): Promise<Project[]> {
    if (API_CONFIG.useMock) {
      return [...MOCK_PROJECTS];
    }
    return fetchJson<Project[]>('/projects');
  },

  async getProjectBySlug(slug: string): Promise<Project | null> {
    if (API_CONFIG.useMock) {
      return MOCK_PROJECTS.find((p) => p.slug === slug) ?? null;
    }
    try {
      return await fetchJson<Project>(`/projects/${encodeURIComponent(slug)}`);
    } catch {
      return null;
    }
  },

  async getArticles(type?: ArticleType): Promise<Article[]> {
    if (API_CONFIG.useMock) {
      return type ? MOCK_ARTICLES.filter((a) => a.type === type) : [...MOCK_ARTICLES];
    }
    const query = type ? `?type=${encodeURIComponent(type)}` : '';
    return fetchJson<Article[]>(`/articles${query}`);
  },

  async getArticleBySlug(slug: string, type?: ArticleType): Promise<Article | null> {
    if (API_CONFIG.useMock) {
      return (
        MOCK_ARTICLES.find((a) => a.slug === slug && (!type || a.type === type)) ?? null
      );
    }
    try {
      return await fetchJson<Article>(`/articles/${encodeURIComponent(slug)}`);
    } catch {
      return null;
    }
  },

  async submitContact(payload: ContactPayload): Promise<ContactResponse> {
    if (API_CONFIG.useMock) {
      return {
        id: `msg-${Date.now().toString(36)}`,
        status: 'accepted',
        receivedAt: new Date().toISOString(),
        message: `Terima kasih, ${payload.name}. Pesan mengenai "${payload.topic}" telah dicatat dan tim kami akan merespons dalam 1 hari kerja.`,
      };
    }
    return fetchJson<ContactResponse>('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
