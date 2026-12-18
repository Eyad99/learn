'use client';

import { useState } from 'react';
import { BookOpenText, ChevronDown, Library, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { quranFont } from './fonts';
import { getPageEdges } from './pageEdges';
import { useSurahAyat } from './useSurahAyat';
import type { AyahRecord, MindBranch, MushafPage, SurahMap } from './types';

/** One color per branch so children can follow which ayat belong to which idea. */
export const PALETTE = [
	{ dot: 'bg-emerald-500', soft: 'bg-emerald-500/10', text: 'text-emerald-700 dark:text-emerald-400', border: 'border-emerald-500/40', line: 'before:bg-emerald-500/50' },
	{ dot: 'bg-sky-500', soft: 'bg-sky-500/10', text: 'text-sky-700 dark:text-sky-400', border: 'border-sky-500/40', line: 'before:bg-sky-500/50' },
	{ dot: 'bg-violet-500', soft: 'bg-violet-500/10', text: 'text-violet-700 dark:text-violet-400', border: 'border-violet-500/40', line: 'before:bg-violet-500/50' },
	{ dot: 'bg-amber-500', soft: 'bg-amber-500/10', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-500/40', line: 'before:bg-amber-500/50' },
	{ dot: 'bg-rose-500', soft: 'bg-rose-500/10', text: 'text-rose-700 dark:text-rose-400', border: 'border-rose-500/40', line: 'before:bg-rose-500/50' },
] as const;

const arabicDigits = (n: number) => n.toLocaleString('ar-EG');

export const ayahLabel = (from: number, to: number) => (from === to ? `الآية ${from}` : `الآيات ${from}–${to}`);

/** Uthmani text followed by the ayah-end ornament with its number. */
function AyahText({ ayah }: { ayah: AyahRecord }) {
	return (
		<span>
			{ayah.t}
			<span className='mx-1 whitespace-nowrap text-emerald-700 dark:text-emerald-400'>﴿{arabicDigits(ayah.n)}﴾</span>
		</span>
	);
}

function Evidence({ ayat, color }: { ayat: AyahRecord[]; color: (typeof PALETTE)[number] }) {
	return (
		<div className={cn('mt-4 flex flex-col gap-3 rounded-xl border p-4', color.border, color.soft)}>
			<p className={cn('flex items-center gap-2 text-sm font-semibold', color.text)}>
				<BookOpenText className='h-4 w-4' /> الدليل من المصحف
			</p>
			<p className={cn(quranFont.className, 'text-2xl leading-[2.4] text-foreground')}>
				{ayat.map((a) => (
					<AyahText key={a.n} ayah={a} />
				))}
			</p>
			<p className={cn('mt-1 flex items-center gap-2 text-sm font-semibold', color.text)}>
				<Library className='h-4 w-4' /> التفسير الميسر
			</p>
			<div className='flex flex-col gap-2'>
				{ayat.map((a) => (
					<p key={a.n} className='text-sm leading-7 text-muted-foreground'>
						<span className='font-semibold text-foreground'>({a.n})</span> {a.f}
					</p>
				))}
			</div>
		</div>
	);
}

function BranchCard({
	branch,
	index,
	ayat,
	open,
	onToggle,
}: {
	branch: MindBranch;
	index: number;
	ayat: AyahRecord[] | null;
	open: boolean;
	onToggle: () => void;
}) {
	const color = PALETTE[index % PALETTE.length];
	const isRight = index % 2 === 0; // in RTL the first grid column is on the right

	return (
		<li className='relative pr-12 md:grid md:grid-cols-2 md:gap-12 md:pr-0'>
			{/* Node on the trunk */}
			<span
				aria-hidden
				className={cn(
					'absolute right-5 top-4 z-10 flex h-9 w-9 translate-x-1/2 items-center justify-center rounded-full text-lg shadow-md ring-4 ring-card md:right-1/2',
					color.dot,
				)}
			>
				{branch.emoji}
			</span>

			<div
				className={cn(
					'relative rounded-2xl border-2 bg-card p-5 shadow-xs transition-shadow hover:shadow-md',
					color.border,
					// connector from the card to the trunk
					'before:absolute before:top-8 before:-right-7 before:h-0.5 before:w-7',
					color.line,
					isRight ? 'md:col-start-1 md:before:-left-6 md:before:right-auto md:before:w-6' : 'md:col-start-2 md:before:-right-6 md:before:w-6',
				)}
			>
				<div className='flex flex-wrap items-center justify-between gap-2'>
					<h3 className='text-lg font-bold leading-8'>{branch.title}</h3>
					<span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums', color.soft, color.text)}>
						{ayahLabel(branch.from, branch.to)}
					</span>
				</div>

				<ul className='list-none mt-3 flex flex-col gap-2'>
					{branch.points.map((point) => (
						<li key={point} className='flex gap-2 leading-7 text-muted-foreground'>
							<span aria-hidden className={cn('mt-3 h-1.5 w-1.5 shrink-0 rounded-full', color.dot)} />
							<span>{point}</span>
						</li>
					))}
				</ul>

				<button
					type='button'
					onClick={onToggle}
					aria-expanded={open}
					className={cn(
						'mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-accent sm:inline-flex sm:w-auto sm:py-1.5',
						open && color.soft,
					)}
				>
					<BookOpenText className='h-4 w-4' />
					{open ? 'إخفاء الدليل' : (
						<>
							اعرض الدليل<span className='hidden sm:inline'>: الآيات والتفسير</span>
						</>
					)}
					<ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
				</button>

				{open &&
					(ayat ? (
						<Evidence ayat={ayat} color={color} />
					) : (
						<div className='mt-4 h-32 animate-pulse rounded-xl bg-muted' aria-busy='true' />
					))}
			</div>
		</li>
	);
}

/** Mind map of one mushaf page: the page idea in the center, its topics as branches, the ayat as evidence. */
export default function PageMindMap({ surah, page }: { surah: SurahMap; page: MushafPage }) {
	const data = useSurahAyat(surah.slug);
	const [openBranches, setOpenBranches] = useState<Set<number>>(new Set());
	const [showPage, setShowPage] = useState(false);

	const from = page.branches[0].from;
	const to = page.branches[page.branches.length - 1].to;
	const ayatOnPage = data.status === 'ready' ? data.ayat.filter((a) => a.p === page.page) : null;
	const edges = ayatOnPage?.length ? getPageEdges(ayatOnPage) : null;
	const range = (a: number, b: number) => ayatOnPage?.filter((x) => x.n >= a && x.n <= b) ?? null;

	const toggle = (i: number) =>
		setOpenBranches((prev) => {
			const next = new Set(prev);
			if (next.has(i)) next.delete(i);
			else next.add(i);
			return next;
		});

	return (
		<div dir='rtl' className='flex flex-col gap-8 text-right'>
			{/* Header */}
			<header className='flex flex-col gap-3 border-b pb-6'>
				<div className='flex flex-wrap items-center gap-2 text-xs font-medium'>
					<span className='rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-700 dark:text-emerald-400'>{surah.name}</span>
					<span className='rounded-full border px-3 py-1 tabular-nums'>صفحة {page.page}</span>
					{ayatOnPage?.[0] && <span className='rounded-full border px-3 py-1 tabular-nums'>الجزء {ayatOnPage[0].j}</span>}
					<span className='rounded-full border px-3 py-1 tabular-nums'>{ayahLabel(from, to)}</span>
				</div>
				<h1 className='text-2xl font-bold leading-relaxed md:text-3xl'>ماذا تتحدث عنه هذه الصفحة؟</h1>
				{edges && (
					<div className='grid gap-2 sm:grid-cols-2'>
						<div className='rounded-lg border border-emerald-500/30 bg-emerald-500/5 px-3 py-2'>
							<p className='text-xs font-semibold text-emerald-700 dark:text-emerald-400'>▶ بداية الصفحة (الآية {edges.firstAyah})</p>
							<p className={cn(quranFont.className, 'text-xl leading-[2.2]')}>﴿{edges.start}…﴾</p>
						</div>
						<div className='rounded-lg border border-rose-500/30 bg-rose-500/5 px-3 py-2'>
							<p className='text-xs font-semibold text-rose-700 dark:text-rose-400'>■ نهاية الصفحة (الآية {edges.lastAyah})</p>
							<p className={cn(quranFont.className, 'text-xl leading-[2.2]')}>﴿…{edges.end}﴾</p>
						</div>
					</div>
				)}
				<p className='leading-8 text-muted-foreground'>
					ابدأ من الفكرة الكبيرة في الوسط، ثم اقرأ الفروع واحدًا واحدًا. تحت كل فرع زر يعرض الآيات نفسها من المصحف وتفسيرها من التفسير
					الميسر.
				</p>
			</header>

			{/* Mind map */}
			<section aria-label='الخارطة الذهنية' className='flex flex-col items-center'>
				<div className='relative z-10 w-full max-w-xl rounded-3xl bg-linear-to-br from-emerald-500 to-sky-500 p-0.5 shadow-lg'>
					<div className='flex flex-col items-center gap-2 rounded-[1.4rem] bg-card px-6 py-6 text-center'>
						<span className='text-4xl' aria-hidden>
							{page.emoji}
						</span>
						<p className='text-xs font-medium text-muted-foreground'>الفكرة الكبيرة للصفحة {page.page}</p>
						<h2 className='text-xl font-bold leading-9 md:text-2xl'>{page.theme}</h2>
					</div>
				</div>

				<ol
					className={cn(
						'relative mt-0 flex w-full list-none flex-col gap-6 pt-8',
						// the trunk
						'before:absolute before:bottom-6 before:right-5 before:top-0 before:w-0.5 before:translate-x-1/2 before:bg-border md:before:right-1/2',
					)}
				>
					{page.branches.map((branch, i) => (
						<BranchCard
							key={`${branch.from}-${i}`}
							branch={branch}
							index={i}
							ayat={range(branch.from, branch.to)}
							open={openBranches.has(i)}
							onToggle={() => toggle(i)}
						/>
					))}
				</ol>
			</section>

			{/* Whole page text */}
			<section className='rounded-2xl border bg-muted/30 p-5'>
				<button
					type='button'
					onClick={() => setShowPage((v) => !v)}
					aria-expanded={showPage}
					className='flex w-full items-center justify-between gap-2 text-right font-semibold'
				>
					<span className='flex items-center gap-2'>
						<BookOpenText className='h-5 w-5 text-emerald-600' /> اقرأ الصفحة {page.page} كاملة من المصحف
					</span>
					<ChevronDown className={cn('h-5 w-5 transition-transform', showPage && 'rotate-180')} />
				</button>
				{showPage &&
					(data.status === 'error' ? (
						<p className='mt-4 text-sm text-red-600'>تعذّر تحميل نص الآيات. أعد تحميل الصفحة.</p>
					) : ayatOnPage ? (
						<>
						{/* The basmala opens every surah except At-Tawbah; it is not counted as an ayah here. */}
						{ayatOnPage[0].n === 1 && surah.number !== 9 && (
							<p className={cn(quranFont.className, 'mt-4 text-center text-2xl')}>بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
						)}
						<p className={cn(quranFont.className, 'mt-4 text-justify text-2xl leading-[2.6]')}>
							{ayatOnPage.map((a) => (
								<AyahText key={a.n} ayah={a} />
							))}
						</p>
						</>
					) : (
						<div className='mt-4 h-40 animate-pulse rounded-xl bg-muted' aria-busy='true' />
					))}
			</section>

			{/* Sources */}
			<aside className='flex gap-3 rounded-xl border border-sky-500/30 bg-sky-500/5 p-4 text-sm leading-7 text-muted-foreground'>
				<ShieldCheck className='mt-1 h-5 w-5 shrink-0 text-sky-600' />
				<p>
					<b className='text-foreground'>المصادر:</b> نص الآيات بالرسم العثماني وترقيم صفحات مصحف المدينة النبوية، والتفسير من «التفسير
					الميسر» (مجمع الملك فهد لطباعة المصحف الشريف). هذه الخارطة تلخيص لموضوعات الصفحة بعبارات مأخوذة من الآيات والتفسير الميسر،
					وليست تفسيرًا جديدًا؛ والمرجع دائمًا هو نص الآية وتفسيرها المعروضان تحت كل فرع.
				</p>
			</aside>
		</div>
	);
}
