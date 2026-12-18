import type { AyahRecord } from './types';

/** Pause marks (ۖ ۗ ۚ ۛ ...) and the ۞ sign are separate tokens in the text — they are not words. */
const isMark = (token: string) => /^[ۖ-ۭ]+$/.test(token);

const words = (text: string) => text.split(/\s+/).filter((w) => w && !isMark(w));

export interface PageEdges {
	page: number;
	firstAyah: number;
	lastAyah: number;
	/** The first words of the page, taken word for word from the mushaf text. */
	start: string;
	/** The last words of the page, taken word for word from the mushaf text. */
	end: string;
}

/** How a page begins and ends (Madinah Mushaf pages always begin with a new ayah). */
export function getPageEdges(ayatOnPage: AyahRecord[], count = 4): PageEdges {
	const all = ayatOnPage.flatMap((a) => words(a.t));
	return {
		page: ayatOnPage[0].p,
		firstAyah: ayatOnPage[0].n,
		lastAyah: ayatOnPage[ayatOnPage.length - 1].n,
		start: all.slice(0, count).join(' '),
		end: all.slice(-count).join(' '),
	};
}

export function getAllPageEdges(ayat: AyahRecord[], count = 4): PageEdges[] {
	const byPage = new Map<number, AyahRecord[]>();
	for (const a of ayat) byPage.set(a.p, [...(byPage.get(a.p) ?? []), a]);
	return [...byPage.values()].map((onPage) => getPageEdges(onPage, count));
}
