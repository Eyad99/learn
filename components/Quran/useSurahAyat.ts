'use client';

import { useEffect, useState } from 'react';
import type { AyahRecord, MutashabihatData } from './types';

/**
 * The (large) Quran text files are loaded on demand, so they are only downloaded
 * when a page that needs them is opened.
 */
const ayatLoaders: Record<string, () => Promise<AyahRecord[]>> = {
	baqarah: () => import('./data/baqarah-ayat.json').then((m) => m.default as AyahRecord[]),
};

const mutashabihatLoaders: Record<string, () => Promise<MutashabihatData>> = {
	baqarah: () => import('./data/baqarah-mutashabihat.json').then((m) => m.default as MutashabihatData),
};

const cache = new Map<string, Promise<unknown>>();

function load<T>(key: string, loader: (() => Promise<T>) | undefined): Promise<T> {
	if (!cache.has(key)) {
		if (!loader) return Promise.reject(new Error(`No data for "${key}"`));
		cache.set(
			key,
			loader().catch((error) => {
				cache.delete(key); // allow a retry after a failed download
				throw error;
			}),
		);
	}
	return cache.get(key) as Promise<T>;
}

export type LoadState<T> = { status: 'loading' } | { status: 'error' } | { status: 'ready'; data: T };

function useLazy<T>(key: string, loader: (() => Promise<T>) | undefined): LoadState<T> {
	const [state, setState] = useState<LoadState<T>>({ status: 'loading' });

	useEffect(() => {
		let active = true;
		load(key, loader).then(
			(data) => active && setState({ status: 'ready', data }),
			() => active && setState({ status: 'error' }),
		);
		return () => {
			active = false;
		};
	}, [key, loader]);

	return state;
}

type AyatState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; ayat: AyahRecord[] };

/** Text + At-Tafsir Al-Muyassar of every ayah of the surah. */
export function useSurahAyat(slug: string): AyatState {
	const state = useLazy(`ayat:${slug}`, ayatLoaders[slug]);
	return state.status === 'ready' ? { status: 'ready', ayat: state.data } : state;
}

/** Similar ayat and repeated phrases of the surah. */
export function useMutashabihat(slug: string): LoadState<MutashabihatData> {
	return useLazy(`mutashabihat:${slug}`, mutashabihatLoaders[slug]);
}
