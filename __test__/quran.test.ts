import { describe, expect, it } from '@jest/globals';
import { baqarah } from '../components/Quran/surahs/baqarah';
import type { AyahRecord, SurahMap } from '../components/Quran/types';
import { getAllPageEdges } from '../components/Quran/pageEdges';
import { baqarahMutashabihat, baqarahPhrases } from '../components/Quran/surahs/baqarah-mutashabihat';
import { compareGroup, looseText, noteQuotes } from '../components/Quran/mutashabihat';
import type { MutashabihatData } from '../components/Quran/types';
import baqarahMutashabihatData from '../components/Quran/data/baqarah-mutashabihat.json';
import baqarahAyat from '../components/Quran/data/baqarah-ayat.json';

/**
 * The mind maps must match the Madinah Mushaf exactly: every page listed, every ayah of a page
 * covered by its branches in order, and no ayah borrowed from another page.
 */
const cases: [SurahMap, AyahRecord[]][] = [[baqarah, baqarahAyat as AyahRecord[]]];

describe.each(cases)('%s', (surah, ayat) => {
	it('has the full text and tafsir for every ayah', () => {
		expect(ayat).toHaveLength(surah.ayahCount);
		ayat.forEach((a, i) => {
			expect(a.n).toBe(i + 1);
			expect(a.t.length).toBeGreaterThan(0);
			expect(a.f.length).toBeGreaterThan(0);
		});
	});

	it('lists every mushaf page of the surah, in order', () => {
		const expected = [...new Set(ayat.map((a) => a.p))];
		expect(surah.pages.map((p) => p.page)).toEqual(expected);
	});

	it.each(surah.pages.map((p) => [p.page, p] as const))('page %i: branches cover exactly the ayat on the page', (_, page) => {
		const onPage = ayat.filter((a) => a.p === page.page).map((a) => a.n);
		const covered: number[] = [];
		for (const b of page.branches) {
			expect(b.from).toBeLessThanOrEqual(b.to);
			expect(b.points.length).toBeGreaterThan(0);
			for (let n = b.from; n <= b.to; n++) if (covered.at(-1) !== n) covered.push(n);
		}
		expect(covered).toEqual(onPage);
	});

	it('sections cover the whole surah in order without splitting a page branch', () => {
		let next = 1;
		for (const section of surah.sections) {
			expect(section.from).toBe(next);
			expect(section.to).toBeGreaterThanOrEqual(section.from);
			next = section.to + 1;
		}
		expect(next - 1).toBe(surah.ayahCount);

		const branches = surah.pages.flatMap((p) => p.branches);
		for (const b of branches) {
			const inside = surah.sections.filter((s) => b.from >= s.from && b.to <= s.to);
			expect([b.title, inside.length]).toEqual([b.title, 1]);
		}
	});

	it('page beginnings and endings come word for word from the page text', () => {
		const edges = getAllPageEdges(ayat);
		expect(edges.map((e) => e.page)).toEqual(surah.pages.map((p) => p.page));
		for (const e of edges) {
			const text = ayat.filter((a) => a.p === e.page).map((a) => a.t).join(' ');
			expect(e.start.split(' ')).toHaveLength(4);
			expect(e.end.split(' ')).toHaveLength(4);
			for (const w of [...e.start.split(' '), ...e.end.split(' ')]) expect(text).toContain(w);
		}
	});
});

describe('Al-Baqarah mutashabihat', () => {
	const data = baqarahMutashabihatData as MutashabihatData;

	it.each(baqarahMutashabihat.map((g) => [g.id, g] as const))('%s: refs, ranges and note quotes come from the mushaf', (_, group) => {
		expect(group.refs.length).toBeGreaterThanOrEqual(2);
		expect(group.refs[0].ref.startsWith('2:')).toBe(true);
		for (const { ref, range } of group.refs) {
			const entry = data.ayat[ref];
			expect(entry).toBeDefined();
			if (range) {
				const [from, to = entry.w.length] = range;
				expect(from).toBeGreaterThanOrEqual(1);
				expect(to).toBeLessThanOrEqual(entry.w.length);
				expect(from).toBeLessThanOrEqual(to);
			}
		}
		// every quoted phrase of the note must be written in one of the group's ayat
		const texts = group.refs.map(({ ref }) => looseText(data.ayat[ref].w.join(' ')));
		for (const quote of noteQuotes(group.note)) {
			expect([quote, texts.some((t) => t.includes(looseText(quote)))]).toEqual([quote, true]);
		}
		// Baqarah ayat must be on the page the page maps say
		for (const { ref } of group.refs.filter((r) => r.ref.startsWith('2:'))) {
			const n = Number(ref.split(':')[1]);
			expect(data.ayat[ref].p).toBe((baqarahAyat as AyahRecord[])[n - 1].p);
		}
		expect(compareGroup(group, data)).toHaveLength(group.refs.length);
	});

	it('identical ayat show no difference, and different ones do', () => {
		const same = compareGroup(baqarahMutashabihat.find((g) => g.id === 'ummatun-khalat')!, data);
		expect(same.every((a) => a.different.size === 0)).toBe(true);
		const istasqa = compareGroup(baqarahMutashabihat.find((g) => g.id === 'istasqa')!, data);
		expect(istasqa.every((a) => a.different.size > 0)).toBe(true);
	});

	it('every phrase has its places computed and highlighted', () => {
		for (const p of baqarahPhrases) {
			const info = data.phrases[p.id];
			expect(info.hits.length).toBeGreaterThan(0);
			for (const h of info.hits) expect(h.hl.length).toBeGreaterThan(0);
		}
		// يسألونك: 189, 215, 217, 219 (twice), 220, 222
		expect(data.phrases.yasalunaka.hits.map((h) => [h.a, h.count])).toEqual([[189, 1], [215, 1], [217, 1], [219, 2], [220, 1], [222, 1]]);
	});
});

