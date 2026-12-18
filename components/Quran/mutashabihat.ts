import type { MutashabihatData, MutashabihGroup, MutashabihRef } from './types';

type AyahEntry = MutashabihatData['ayat'][string];

export interface DisplayedAyah {
	ref: string;
	surahNumber: number;
	ayahNumber: number;
	surah: string;
	page: number;
	/** Uthmani words shown (only the range when one is given) */
	words: string[];
	/** Index in `words` of every word that differs from the other ayat of the group */
	different: Set<number>;
	/** Words were cut before / after the shown range */
	cutStart: boolean;
	cutEnd: boolean;
}

export const parseRef = (ref: string) => {
	const [s, a] = ref.split(':').map(Number);
	return { surahNumber: s, ayahNumber: a };
};

function slice(entry: AyahEntry, range?: MutashabihRef['range']) {
	const from = (range?.[0] ?? 1) - 1;
	const to = range?.[1] ?? entry.w.length;
	return { w: entry.w.slice(from, to), n: entry.n.slice(from, to), cutStart: from > 0, cutEnd: to < entry.w.length };
}

/** Longest common subsequence of words; returns the matched indexes of a and of b. */
function lcs(a: string[], b: string[]) {
	const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
	for (let i = a.length - 1; i >= 0; i--)
		for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
	const inA = new Set<number>();
	const inB = new Set<number>();
	for (let i = 0, j = 0; i < a.length && j < b.length; ) {
		if (a[i] === b[j]) {
			inA.add(i++);
			inB.add(j++);
		} else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
		else j++;
	}
	return { inA, inB };
}

/**
 * Shows each ayah of a group and marks the words that differ, by comparing the words themselves:
 * every other ayah is compared with the first one, and a word of the first ayah is marked when
 * at least one of the others does not share it.
 */
export function compareGroup(group: MutashabihGroup, data: MutashabihatData): DisplayedAyah[] {
	const parts = group.refs.map(({ ref, range }) => {
		const entry = data.ayat[ref];
		if (!entry) throw new Error(`Missing ayah ${ref} — rebuild the mutashabihat data`);
		return { ref, entry, ...slice(entry, range) };
	});
	const [base, ...others] = parts;
	const baseDifferent = new Set<number>();
	const othersDifferent = others.map((o) => {
		const { inA, inB } = lcs(base.n, o.n);
		// Only compare the part of the first ayah that this ayah covers (an excerpt says nothing about the rest):
		// the matched stretch, widened by the words this ayah has before its first / after its last match.
		const leading = Math.min(...inB);
		const trailing = o.n.length - 1 - Math.max(...inB);
		const first = Math.min(...inA) - leading;
		const last = Math.max(...inA) + trailing;
		base.n.forEach((_, i) => i >= first && i <= last && !inA.has(i) && baseDifferent.add(i));
		return new Set(o.n.map((_, i) => i).filter((i) => !inB.has(i)));
	});

	return parts.map((p, i) => ({
		ref: p.ref,
		...parseRef(p.ref),
		surah: p.entry.surah,
		page: p.entry.p,
		words: p.w,
		different: i === 0 ? baseDifferent : othersDifferent[i - 1],
		cutStart: p.cutStart,
		cutEnd: p.cutEnd,
	}));
}

/** Letters only (no alef/waw/ya/hamza, no spaces): used to check that a quoted phrase really is in an ayah. */
export const looseText = (s: string) =>
	s
		.replace(/[ً-ٰٟۖ-ۭـ]/g, '')
		.replace(/[ٱأإآ]/g, 'ا')
		.replace(/ى/g, 'ي')
		.replace(/ة/g, 'ه')
		.replace(/[اويءئؤ\s]/g, '');

/** The ﴿…﴾ quotes of a note */
export const noteQuotes = (note: string) => [...note.matchAll(/﴿([^﴾]+)﴾/g)].map((m) => m[1]);

/** Splits a note into plain text and quotes so the quotes can be styled. */
export const noteParts = (note: string) =>
	note.split(/(﴿[^﴾]+﴾)/g).filter(Boolean).map((part) => ({ quote: part.startsWith('﴿'), text: part }));

/** Light normalization for search: no diacritics, one form of alef / ya / ta marbuta. */
export const searchText = (s: string) =>
	s
		.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
		.replace(/[ٱأإآ]/g, 'ا')
		.replace(/ى/g, 'ي')
		.replace(/ة/g, 'ه')
		.replace(/\s+/g, ' ')
		.trim();
