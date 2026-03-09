/**
 * API Specs for Blog / Diary feature.
 * Defines the contract between frontend and backend.
 * Currently the app uses localStorage (blog.store.ts).
 * Swap in apiRequest() calls once the backend is ready.
 *
 * Base path: /v1/blog
 */

import { ApiTypeBuilder } from '@/networks/api-request.ts';
import type { DiaryEntry, CreateDiaryRequest } from '@/features/blog/blog.store.ts';

// GET /v1/blog/entries — returns metadata only (no content) for performance
export const apiGetDiaryEntries = new ApiTypeBuilder('/v1/blog/entries', 'GET')
  .setResponse<Omit<DiaryEntry, 'content' | 'contentIv'>[]>()
  .build();

// POST /v1/blog/entries — create entry
export const apiCreateDiaryEntry = new ApiTypeBuilder('/v1/blog/entries', 'POST')
  .setRequest<CreateDiaryRequest>()
  .setResponse<DiaryEntry>()
  .build();

// GET /v1/blog/entries/:id — get single entry with content
export const apiGetDiaryEntry = new ApiTypeBuilder('/v1/blog/entries/:id', 'GET')
  .setResponse<DiaryEntry>()
  .build();

// PUT /v1/blog/entries/:id — update entry
export const apiUpdateDiaryEntry = new ApiTypeBuilder('/v1/blog/entries/:id', 'PUT')
  .setRequest<Partial<CreateDiaryRequest>>()
  .setResponse<DiaryEntry>()
  .build();

// DELETE /v1/blog/entries/:id — delete entry
export const apiDeleteDiaryEntry = new ApiTypeBuilder('/v1/blog/entries/:id', 'DELETE')
  .build();

/*
 * Backend request body (POST / PUT):
 * {
 *   title: string
 *   date: string           // 'YYYY-MM-DD'
 *   mood?: string          // not encrypted
 *   tags?: string[]        // not encrypted
 *   isPrivate: boolean
 *   content: string        // plain HTML (public) | AES-GCM ciphertext base64 (private)
 *   contentIv?: string     // AES-GCM IV base64, required when isPrivate = true
 * }
 */
