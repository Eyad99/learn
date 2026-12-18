'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronsDownUp, ChevronsUpDown, Repeat, Search, SearchX, ShieldCheck, Sparkles, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { quranFont } from './fonts';
import { compareGroup, noteParts, parseRef, searchText, type DisplayedAyah } from './mutashabihat';
import { useMutashabihat } from './useSurahAyat';
import type { MutashabihatData, MutashabihGroup, RepeatedPhrase, SurahMap } from './types';

type Tab = 'similar' | 'phrases';
type Filter = 'all' | 'inside' | 'outside';

const arabicDigits = (n: number) => n.toLocaleString('ar-EG');
const shortName = (surah: string) => surah.replace('سورة ', '');

const DIFF_MARK = 'rounded-sm bg-amber-200/80 px-0.5 text-amber-950 dark:bg-amber-500/30 dark:text-amber-100';
const PHRASE_MARK = 'rounded-sm bg-emerald-200/80 px-0.5 text-emerald-950 dark:bg-emerald-500/30 dark:text-emerald-100';
const QURAN_TEXT = 'text-[1.35rem] leading-[2.15] sm:text-2xl sm:leading-[2.3]';

/* ------------------------------------------------------------------ small pieces */

function QuranWords({ words, marked, markClass }: { words: string[]; marked: Set<number>; markClass: string }) {
	return (
		<>
			{words.map((w, i) => (
				<span key={i}>
					<span className={cn(marked.has(i) && markClass)}>{w}</span>{' '}
				</span>
			))}
		</>
	);
}

function AyahEnd({ n }: { n: number }) {
	return <span className='whitespace-nowrap text-emerald-700 dark:text-emerald-400'>﴿{arabicDigits(n)}﴾</span>;
}

/** "البقرة · الآية 58 · ص 9" — links to the page map when the ayah is in the current surah. */
function AyahMeta({ surah, surahNumber, ayahNumber, page, current }: { surah: string; surahNumber: number; ayahNumber: number; page: number; current: SurahMap }) {
	const inSurah = surahNumber === current.number;
	const content = (
		<>
			<span className='font-semibold text-foreground'>{shortName(surah)}</span>
			<span className='text-muted-foreground'>· الآية {ayahNumber}</span>
			<span className='text-muted-foreground'>· صفحة {page}</span>
		</>
	);
	return inSurah ? (
		<Link
			href={`/quran?page=${current.slug}-${page}`}
			className='inline-flex flex-wrap items-center gap-1 rounded-md text-xs underline-offset-4 hover:underline'
			title='افتح خارطة الصفحة'
		>
			{content}
		</Link>
	) : (
		<span className='inline-flex flex-wrap items-center gap-1 text-xs'>{content}</span>
	);
}

function Chevron({ open }: { open: boolean }) {
	return (
		<span className='mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors group-hover:text-foreground'>
			<ChevronDown className={cn('h-4 w-4 transition-transform duration-200', open && 'rotate-180')} />
		</span>
	);
}

/* ------------------------------------------------------------------ similar ayat */

function GroupItem({
	group,
	number,
	data,
	surah,
	open,
	onToggle,
}: {
	group: MutashabihGroup;
	number: number;
	data: MutashabihatData;
	surah: SurahMap;
	open: boolean;
	onToggle: () => void;
}) {
	const ayat: DisplayedAyah[] = useMemo(() => compareGroup(group, data), [group, data]);
	const outside = ayat.some((a) => a.surahNumber !== surah.number);
	const bodyId = `group-${group.id}`;

	return (
		<li className={cn('overflow-hidden rounded-xl border bg-card transition-shadow', open ? 'shadow-sm' : 'hover:shadow-xs')}>
			<button
				type='button'
				onClick={onToggle}
				aria-expanded={open}
				aria-controls={bodyId}
				className='group flex w-full items-start gap-3 p-3 text-right sm:p-4'
			>
				<span className='mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold tabular-nums'>{number}</span>
				<span className='min-w-0 flex-1'>
					<span className='flex flex-wrap items-center gap-x-2 gap-y-1'>
						<span className='font-bold leading-7'>{group.title}</span>
						<span
							className={cn(
								'rounded-full px-2 py-px text-[11px] font-medium',
								outside ? 'bg-sky-500/10 text-sky-700 dark:text-sky-400' : 'bg-violet-500/10 text-violet-700 dark:text-violet-400',
							)}
						>
							{outside ? 'مع سور أخرى' : 'داخل السورة'}
						</span>
					</span>
					<span className='mt-1 flex flex-wrap gap-1.5'>
						{ayat.map((a) => (
							<span
								key={a.ref}
								className={cn(
									'rounded-md border px-1.5 py-px text-[11px] tabular-nums',
									a.surahNumber === surah.number ? 'border-emerald-500/30 text-emerald-700 dark:text-emerald-400' : 'text-muted-foreground',
								)}
							>
								{shortName(a.surah)} {a.ayahNumber}
							</span>
						))}
					</span>
				</span>
				<Chevron open={open} />
			</button>

			{open && (
				<div id={bodyId} className='flex flex-col gap-2.5 border-t bg-muted/20 p-3 animate-in fade-in-0 duration-200 sm:gap-3 sm:p-4'>
					{ayat.map((a) => (
						<div
							key={a.ref}
							className={cn(
								'rounded-lg border bg-card px-3 py-2.5 sm:px-4 sm:py-3',
								a.surahNumber === surah.number && 'border-s-4 border-s-emerald-500',
							)}
						>
							<AyahMeta {...a} current={surah} />
							<p className={cn(quranFont.className, QURAN_TEXT, 'mt-1 text-foreground')}>
								{a.cutStart && <span className='text-muted-foreground'>… </span>}
								<QuranWords words={a.words} marked={a.different} markClass={DIFF_MARK} />
								{a.cutEnd ? <span className='text-muted-foreground'>…</span> : <AyahEnd n={a.ayahNumber} />}
							</p>
						</div>
					))}

					<div className='rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2.5 text-sm leading-7 sm:px-4'>
						<span className='me-1 font-semibold text-amber-800 dark:text-amber-300'>الفرق:</span>
						{noteParts(group.note).map((part, i) =>
							part.quote ? (
								<span key={i} className={cn(quranFont.className, 'text-[1.05rem] text-foreground')}>
									{part.text}
								</span>
							) : (
								<span key={i} className='text-muted-foreground'>
									{part.text}
								</span>
							),
						)}
					</div>
				</div>
			)}
		</li>
	);
}

/* ------------------------------------------------------------------ repeated phrases */

function PhraseItem({
	phrase,
	data,
	surah,
	open,
	onToggle,
}: {
	phrase: RepeatedPhrase;
	data: MutashabihatData;
	surah: SurahMap;
	open: boolean;
	onToggle: () => void;
}) {
	const info = data.phrases[phrase.id];
	if (!info) return null;
	const inSurah = info.hits.reduce((n, h) => n + h.count, 0);
	const bodyId = `phrase-${phrase.id}`;

	return (
		<li className={cn('overflow-hidden rounded-xl border bg-card transition-shadow', open ? 'shadow-sm' : 'hover:shadow-xs')}>
			<button
				type='button'
				onClick={onToggle}
				aria-expanded={open}
				aria-controls={bodyId}
				className='group flex w-full items-start gap-3 p-3 text-right sm:p-4'
			>
				<span className='min-w-0 flex-1'>
					<span className='block font-bold leading-7'>{phrase.title}</span>
					<span className='mt-1.5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap'>
						<span className='rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs'>
							<b className='text-base tabular-nums text-emerald-700 dark:text-emerald-400'>{inSurah}</b>{' '}
							<span className='text-muted-foreground'>
								في {shortName(surah.name)}
								{inSurah !== info.hits.length && ` · ${info.hits.length} آيات`}
							</span>
						</span>
						<span className='rounded-lg bg-muted px-2.5 py-1 text-xs'>
							<b className='text-base tabular-nums'>{info.total}</b>{' '}
							<span className='text-muted-foreground'>
								في القرآن · {info.surahCount} {info.surahCount === 1 ? 'سورة' : 'سور'}
							</span>
						</span>
					</span>
					<span className='mt-2 flex flex-wrap gap-1'>
						{info.hits.map((h) => (
							<span key={h.a} dir='ltr' className='rounded-md border px-1.5 py-px text-[11px] tabular-nums text-muted-foreground'>
								{h.a}
								{h.count > 1 && <span className='ms-0.5 font-semibold text-emerald-700 dark:text-emerald-400'>×{h.count}</span>}
							</span>
						))}
					</span>
				</span>
				<Chevron open={open} />
			</button>

			{open && (
				<ol id={bodyId} className='flex list-none flex-col gap-2.5 border-t bg-muted/20 p-3 animate-in fade-in-0 duration-200 sm:p-4'>
					{info.hits.map((hit) => {
						const ref = `${surah.number}:${hit.a}`;
						const entry = data.ayat[ref];
						return (
							<li key={ref} className='rounded-lg border bg-card px-3 py-2.5 sm:px-4 sm:py-3'>
								<AyahMeta surah={entry.surah} {...parseRef(ref)} page={entry.p} current={surah} />
								<p className={cn(quranFont.className, QURAN_TEXT, 'mt-1')}>
									<QuranWords words={entry.w} marked={new Set(hit.hl)} markClass={PHRASE_MARK} />
									<AyahEnd n={hit.a} />
								</p>
							</li>
						);
					})}
				</ol>
			)}
		</li>
	);
}

/* ------------------------------------------------------------------ page */

function useOpenSet(initial: string[]) {
	const [open, setOpen] = useState<Set<string>>(() => new Set(initial));
	const toggle = (id: string) =>
		setOpen((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	return { open, toggle, setOpen };
}

export default function MutashabihatView({ surah, groups, phrases }: { surah: SurahMap; groups: MutashabihGroup[]; phrases: RepeatedPhrase[] }) {
	const state = useMutashabihat(surah.slug);
	const data = state.status === 'ready' ? state.data : null;
	const [tab, setTab] = useState<Tab>('similar');
	const [filter, setFilter] = useState<Filter>('all');
	const [query, setQuery] = useState('');
	const openGroups = useOpenSet(groups.slice(0, 1).map((g) => g.id));
	const openPhrases = useOpenSet(phrases.slice(0, 1).map((p) => p.id));

	const isOutside = (g: MutashabihGroup) => g.refs.some((r) => parseRef(r.ref).surahNumber !== surah.number);
	const counts = { all: groups.length, inside: groups.filter((g) => !isOutside(g)).length, outside: groups.filter(isOutside).length };

	/** Search in the title, the note, the surah names and the ayah text itself. */
	const haystack = useMemo(() => {
		const map = new Map<string, string>();
		if (!data) return map;
		for (const g of groups) {
			const parts = [g.title, g.note, ...g.refs.flatMap(({ ref }) => [data.ayat[ref]?.surah ?? '', data.ayat[ref]?.n.join(' ') ?? '', ref])];
			map.set(g.id, searchText(parts.join(' ')));
		}
		for (const p of phrases) map.set(`p:${p.id}`, searchText(`${p.title} ${p.phrase}`));
		return map;
	}, [data, groups, phrases]);

	const q = searchText(query);
	const shownGroups = groups.filter((g) => (filter === 'all' || (filter === 'outside') === isOutside(g)) && (!q || haystack.get(g.id)?.includes(q)));
	const shownPhrases = phrases.filter((p) => !q || haystack.get(`p:${p.id}`)?.includes(q));

	const list = tab === 'similar' ? shownGroups.map((g) => g.id) : shownPhrases.map((p) => p.id);
	const opener = tab === 'similar' ? openGroups : openPhrases;
	const allOpen = list.length > 0 && list.every((id) => opener.open.has(id));

	const tabs: { id: Tab; label: string; icon: typeof Repeat; count: number }[] = [
		{ id: 'similar', label: 'المتشابهات', icon: Repeat, count: groups.length },
		{ id: 'phrases', label: 'الألفاظ المكررة', icon: Sparkles, count: phrases.length },
	];
	const filters: { id: Filter; label: string }[] = [
		{ id: 'all', label: 'الكل' },
		{ id: 'inside', label: 'داخل السورة' },
		{ id: 'outside', label: 'مع سور أخرى' },
	];

	return (
		<div dir='rtl' className='flex flex-col gap-5 text-right sm:gap-6'>
			{/* Header */}
			<header className='flex flex-col gap-2 border-b pb-5 sm:pb-6'>
				<p className='text-xs font-medium text-emerald-700 dark:text-emerald-400'>{surah.name}</p>
				<h1 className='text-2xl font-bold leading-snug md:text-3xl'>المتشابهات والألفاظ المكررة</h1>
				<p className='text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8'>
					آيات تتشابه ألفاظها مع آيات أخرى في السورة نفسها أو في سور أخرى، مع تلوين الكلمات المختلفة، وألفاظ تكررت في السورة مع كل
					مواضعها.
				</p>
			</header>

			{/* Tabs */}
			<div role='tablist' aria-label='الأقسام' className='grid grid-cols-2 gap-1 rounded-xl bg-muted p-1'>
				{tabs.map(({ id, label, icon: Icon, count }) => (
					<button
						key={id}
						type='button'
						role='tab'
						aria-selected={tab === id}
						onClick={() => setTab(id)}
						className={cn(
							'flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium transition-all',
							tab === id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
						)}
					>
						<Icon className='h-4 w-4 shrink-0' />
						{label}
						<span className={cn('rounded-full px-1.5 text-[11px] tabular-nums', tab === id ? 'bg-muted' : 'bg-background/60')}>{count}</span>
					</button>
				))}
			</div>

			{/* Toolbar */}
			<div className='flex flex-col gap-3'>
				<div className='relative'>
					<Search className='pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
					<input
						type='search'
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder={tab === 'similar' ? 'ابحث بكلمة من الآية أو اسم سورة…' : 'ابحث عن لفظ…'}
						aria-label='بحث'
						className='h-10 w-full rounded-lg border bg-background pe-9 ps-9 text-sm outline-hidden transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/30 [&::-webkit-search-cancel-button]:hidden'
					/>
					{query && (
						<button
							type='button'
							onClick={() => setQuery('')}
							aria-label='مسح البحث'
							className='absolute end-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground hover:text-foreground'
						>
							<X className='h-4 w-4' />
						</button>
					)}
				</div>

				<div className='flex items-center justify-between gap-3'>
					{tab === 'similar' ? (
						<div className='-mx-1 flex min-w-0 gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none]'>
							{filters.map((f) => (
								<button
									key={f.id}
									type='button'
									onClick={() => setFilter(f.id)}
									aria-pressed={filter === f.id}
									className={cn(
										'shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium transition-colors sm:text-sm',
										filter === f.id ? 'border-foreground bg-foreground text-background' : 'bg-card hover:bg-accent',
									)}
								>
									{f.label} <span className='tabular-nums opacity-60'>{counts[f.id]}</span>
								</button>
							))}
						</div>
					) : (
						<p className='text-xs text-muted-foreground'>المواضع والأعداد محسوبة آليًا من نص المصحف</p>
					)}
					<button
						type='button'
						disabled={!list.length}
						onClick={() => opener.setOpen(allOpen ? new Set() : new Set(list))}
						className='flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-40'
					>
						{allOpen ? <ChevronsDownUp className='h-4 w-4' /> : <ChevronsUpDown className='h-4 w-4' />}
						<span className='hidden sm:inline'>{allOpen ? 'طيّ الكل' : 'فتح الكل'}</span>
					</button>
				</div>

				{tab === 'similar' && (
					<p className='flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground'>
						<span className='flex items-center gap-1.5'>
							<span className={cn(DIFF_MARK, 'px-1.5')}>كلمة</span> مختلفة بين الآيات
						</span>
						<span className='flex items-center gap-1.5'>
							<span className='h-3 w-1 rounded-full bg-emerald-500' /> آية من {shortName(surah.name)}
						</span>
					</p>
				)}
			</div>

			{/* Content */}
			{state.status === 'error' && (
				<p className='rounded-lg border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-700 dark:text-red-400'>
					تعذّر تحميل البيانات. أعد تحميل الصفحة.
				</p>
			)}
			{state.status === 'loading' && (
				<div className='flex flex-col gap-3' aria-busy='true'>
					{Array.from({ length: 5 }, (_, i) => (
						<div key={i} className='h-20 animate-pulse rounded-xl bg-muted' />
					))}
				</div>
			)}

			{data && (tab === 'similar' ? shownGroups.length : shownPhrases.length) === 0 && (
				<div className='flex flex-col items-center gap-2 rounded-xl border border-dashed px-4 py-12 text-center'>
					<SearchX className='h-8 w-8 text-muted-foreground' />
					<p className='font-medium'>لا توجد نتائج</p>
					<p className='text-sm text-muted-foreground'>جرّب كلمة أخرى أو غيّر التصفية.</p>
				</div>
			)}

			{data && tab === 'similar' && shownGroups.length > 0 && (
				<ol className='flex list-none flex-col gap-2.5 sm:gap-3'>
					{shownGroups.map((g) => (
						<GroupItem
							key={g.id}
							group={g}
							number={groups.indexOf(g) + 1}
							data={data}
							surah={surah}
							open={openGroups.open.has(g.id)}
							onToggle={() => openGroups.toggle(g.id)}
						/>
					))}
				</ol>
			)}

			{data && tab === 'phrases' && shownPhrases.length > 0 && (
				<ol className='flex list-none flex-col gap-2.5 sm:gap-3'>
					{shownPhrases.map((p) => (
						<PhraseItem
							key={p.id}
							phrase={p}
							data={data}
							surah={surah}
							open={openPhrases.open.has(p.id)}
							onToggle={() => openPhrases.toggle(p.id)}
						/>
					))}
				</ol>
			)}

			<aside className='flex gap-3 rounded-xl border bg-muted/30 p-3 text-xs leading-6 text-muted-foreground sm:p-4 sm:text-sm sm:leading-7'>
				<ShieldCheck className='mt-0.5 h-4 w-4 shrink-0 text-sky-600 sm:h-5 sm:w-5' />
				<p>
					نص الآيات منقول من المصحف بالرسم العثماني، والكلمات المختلفة تُلوَّن آليًا بمقارنة ألفاظ الآيات، ومواضع الألفاظ وأعدادها محسوبة
					آليًا من نص المصحف. نكتفي بوصف الفروق دون ذكر أسبابها.
				</p>
			</aside>
		</div>
	);
}
