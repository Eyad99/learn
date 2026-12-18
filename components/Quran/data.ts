import { createElement } from 'react';
import { BookOpen } from 'lucide-react';
import type { LearnConfig, LearnGroup, LearnItem } from '@/components/Learn/types';
import MutashabihatView from './MutashabihatView';
import PageEdgesList from './PageEdgesList';
import PageMindMap from './PageMindMap';
import SurahOverview from './SurahOverview';
import { baqarah } from './surahs/baqarah';
import { baqarahMutashabihat, baqarahPhrases } from './surahs/baqarah-mutashabihat';
import type { MushafPage, MutashabihGroup, RepeatedPhrase, SurahMap } from './types';

/** Every surah that has page mind maps. Add new surahs here (in mushaf order). */
export const surahs: SurahMap[] = [baqarah];

export const pageParam = (surah: SurahMap, page: MushafPage) => `${surah.slug}-${page.page}`;

/** URL value of the whole-surah explanation, e.g. /quran?page=baqarah */
export const surahParam = (surah: SurahMap) => surah.slug;

/** First item of every surah in the sidebar: the explanation of the whole surah. */
function surahItem(surah: SurahMap): LearnItem {
	const Overview = () => createElement(SurahOverview, { surah });
	Overview.displayName = `QuranSurah${surah.number}`;
	return {
		id: surah.number * 1000,
		title: `🗺️ شرح ${surah.name} ككل`,
		param: surahParam(surah),
		description: Overview,
	};
}

/** Similar ayat and repeated phrases, per surah slug. */
const mutashabihat: Record<string, { groups: MutashabihGroup[]; phrases: RepeatedPhrase[] }> = {
	baqarah: { groups: baqarahMutashabihat, phrases: baqarahPhrases },
};

/** URL value of the similar ayat page, e.g. /quran?page=baqarah-mutashabihat */
export const mutashabihatParam = (surah: SurahMap) => `${surah.slug}-mutashabihat`;
export const hasMutashabihat = (surah: SurahMap) => surah.slug in mutashabihat;

function mutashabihatItem(surah: SurahMap): LearnItem[] {
	const content = mutashabihat[surah.slug];
	if (!content) return [];
	const View = () => createElement(MutashabihatView, { surah, ...content });
	View.displayName = `QuranMutashabihat${surah.number}`;
	return [{ id: surah.number * 1000 + 998, title: '🔁 المتشابهات والألفاظ المكررة', param: mutashabihatParam(surah), description: View }];
}

/** URL value of the page beginnings/endings list, e.g. /quran?page=baqarah-edges */
export const edgesParam = (surah: SurahMap) => `${surah.slug}-edges`;

/** Second item of every surah: how each of its pages begins and ends. */
function edgesItem(surah: SurahMap): LearnItem {
	const Edges = () => createElement(PageEdgesList, { surah });
	Edges.displayName = `QuranEdges${surah.number}`;
	return {
		id: surah.number * 1000 + 999,
		title: '📑 بداية ونهاية كل صفحة',
		param: edgesParam(surah),
		description: Edges,
	};
}

function pageItem(surah: SurahMap, page: MushafPage): LearnItem {
	const Page = () => createElement(PageMindMap, { surah, page });
	Page.displayName = `QuranPage${page.page}`;
	return {
		id: surah.number * 1000 + page.page,
		title: `صفحة ${page.page} · ${page.theme}`,
		param: pageParam(surah, page),
		description: Page,
	};
}

export const quranGroups: LearnGroup[] = surahs.map((surah) => ({
	category: {
		id: surah.slug,
		label: surah.name,
		description: `${surah.revelation} · ${surah.ayahCount} آية · ${surah.pages.length} صفحة`,
		icon: BookOpen,
		accent: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
		isTrack: true,
	},
	items: [surahItem(surah), edgesItem(surah), ...mutashabihatItem(surah), ...surah.pages.map((page) => pageItem(surah, page))],
}));

export const quranConfig: LearnConfig = {
	groups: quranGroups,
	basePath: '/quran',
	paramKey: 'page',
	rootLabel: 'القرآن',
	itemNoun: 'صفحة',
	searchPlaceholder: 'ابحث عن موضوع أو رقم صفحة...',
	dir: 'rtl',
	// Item positions would be confused with mushaf page numbers
	numbered: false,
	labels: { previous: 'السابق', next: 'التالي' },
};
