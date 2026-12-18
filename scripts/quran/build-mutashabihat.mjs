/**
 * Builds components/Quran/data/<slug>-mutashabihat.json from the full mushaf text.
 *
 * Usage (download the two editions once, then run):
 *   curl -o uthmani.json https://api.alquran.cloud/v1/quran/quran-uthmani
 *   curl -o clean.json   https://api.alquran.cloud/v1/quran/quran-simple-clean
 *   node scripts/quran/build-mutashabihat.mjs uthmani.json clean.json baqarah 2
 *
 * It reads the refs and phrases from components/Quran/surahs/<slug>-mutashabihat.ts and stores:
 *   - the Uthmani words of every referenced ayah (and of every ayah of the surah that contains a phrase),
 *   - for every phrase: its places in the surah and its count in the whole Quran.
 * Nothing in the output is typed by hand: it all comes from the two editions.
 */
import fs from 'node:fs';
import path from 'node:path';

const [uthmaniPath, cleanPath, slug, surahArg] = process.argv.slice(2);
if (!uthmaniPath || !cleanPath || !slug || !surahArg) {
	console.error('usage: node build-mutashabihat.mjs <uthmani.json> <clean.json> <slug> <surah number>');
	process.exit(1);
}
const surahNumber = Number(surahArg);
const root = path.resolve(import.meta.dirname, '../..');

const isMark = (w) => /^[ۖ-ۭ]+$/.test(w);
export const norm = (w) =>
	w
		.replace(/[ً-ٰٟۖ-ۭـ]/g, '')
		.replace(/[ٱأإآ]/g, 'ا')
		.replace(/ى/g, 'ي')
		.replace(/ة/g, 'ه');

const BASMALA = ['بسم', 'الله', 'الرحمن', 'الرحيم'];
function words(text, surah, ayah) {
	let w = text.split(/\s+/).filter((x) => x && !isMark(x));
	// the API prefixes the basmala to the first ayah of every surah except Al-Fatihah and At-Tawbah
	if (ayah === 1 && surah !== 1 && surah !== 9 && w.slice(0, 4).map(norm).join(' ') === BASMALA.join(' ')) w = w.slice(4);
	return w;
}

const load = (p) => JSON.parse(fs.readFileSync(p, 'utf8')).data.surahs;
const uthmani = load(uthmaniPath);
const clean = load(cleanPath);
if (uthmani.length !== 114 || clean.length !== 114) throw new Error('expected 114 surahs in both editions');

const surahName = (s) =>
	uthmani[s - 1].name
		.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
		.replace('ال عمران', 'آل عمران'); // the madda of «آل» is a combining mark in this edition
const ayahOf = (s, a) => {
	const u = uthmani[s - 1]?.ayahs[a - 1];
	if (!u) throw new Error(`unknown ayah ${s}:${a}`);
	const w = words(u.text, s, a);
	return { surah: surahName(s), p: u.page, w, n: w.map(norm) };
};

// --- read the curated config (refs + phrases) from the TS file
const config = fs.readFileSync(path.join(root, `components/Quran/surahs/${slug}-mutashabihat.ts`), 'utf8');
const refs = [...config.matchAll(/ref: '(\d+:\d+)'/g)].map((m) => m[1]);
const phrases = [...config.matchAll(/\{ id: '([^']+)', phrase: '([^']+)'[^\n]*?\}/g)].map((m) => ({
	id: m[1],
	phrase: m[2],
	atStart: m[0].includes('atStart: true'),
}));

const ayat = {};
for (const ref of refs) {
	const [s, a] = ref.split(':').map(Number);
	ayat[ref] = ayahOf(s, a);
}

// --- phrase search on the clean edition (usual spelling), highlighted on the Uthmani words when they line up
function matches(tokens, phrase, atStart) {
	const p = phrase.split(' ').map(norm);
	const found = [];
	for (let i = 0; i + p.length <= tokens.length; i++) {
		if (atStart && i > 0) break;
		const first = tokens[i];
		const firstOk = atStart ? first === p[0] : first === p[0] || first === 'و' + p[0] || first === 'ف' + p[0];
		if (firstOk && p.every((t, k) => k === 0 || tokens[i + k] === t)) found.push(i);
	}
	return found.map((i) => ({ start: i, length: p.length }));
}

/**
 * Finds the phrase in the Uthmani words. The two spellings differ (e.g. «يَٰٓأَيُّهَا» is one word for «يا أيها»),
 * so words are compared by their letters without alef/waw/ya/hamza, and several words may be joined.
 */
const loose = (w) => w.replace(/[اويءئؤ]/g, '');
function highlight(normWords, phrase, atStart) {
	const target = loose(phrase.split(' ').map(norm).join(''));
	const L = normWords.map(loose);
	const hl = [];
	for (let i = 0; i < L.length; i++) {
		if (atStart && i > 0) break;
		let joined = '';
		for (let j = i; j < L.length && joined.length < target.length + 1; j++) {
			joined += L[j];
			if (joined === target || joined === 'ف' + target) {
				for (let k = i; k <= j; k++) hl.push(k);
				i = j;
				break;
			}
		}
	}
	return hl;
}

const out = {};
for (const { id, phrase, atStart } of phrases) {
	let total = 0;
	const surahs = new Set();
	const hits = [];
	for (const s of clean) {
		for (const a of s.ayahs) {
			const tokens = words(a.text, s.number, a.numberInSurah).map(norm);
			const m = matches(tokens, phrase, atStart);
			if (!m.length) continue;
			total += m.length;
			surahs.add(s.number);
			if (s.number !== surahNumber) continue;
			const ref = `${s.number}:${a.numberInSurah}`;
			ayat[ref] ??= ayahOf(s.number, a.numberInSurah);
			const hl = highlight(ayat[ref].n, phrase, atStart);
			hits.push({ a: a.numberInSurah, count: m.length, hl });
		}
	}
	if (!hits.length) throw new Error(`phrase "${phrase}" not found in surah ${surahNumber}`);
	out[id] = { total, surahCount: surahs.size, hits };
}

const target = path.join(root, `components/Quran/data/${slug}-mutashabihat.json`);
fs.writeFileSync(target, JSON.stringify({ ayat, phrases: out }));
console.log(`wrote ${path.relative(root, target)}: ${Object.keys(ayat).length} ayat, ${phrases.length} phrases`);
for (const { id, phrase } of phrases) console.log(`  ${phrase}: ${out[id].hits.length} ayat in surah, ${out[id].total} in the Quran`);
