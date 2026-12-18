'use client';

import Link from 'next/link';
import { ArrowLeft, BookOpenText, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ayahLabel, PALETTE } from './PageMindMap';
import { useSurahAyat } from './useSurahAyat';
import type { MindBranch, MushafPage, SurahMap, SurahSection } from './types';

const pageHref = (surah: SurahMap, page: number) => `/quran?page=${surah.slug}-${page}`;

/** The page branches inside a section: the section's details come from the already-sourced page maps. */
function sectionBranches(surah: SurahMap, section: SurahSection) {
	const result: { page: MushafPage; branch: MindBranch }[] = [];
	for (const page of surah.pages)
		for (const branch of page.branches) if (branch.from >= section.from && branch.to <= section.to) result.push({ page, branch });
	return result;
}

function SectionCard({ surah, section, index }: { surah: SurahMap; section: SurahSection; index: number }) {
	const color = PALETTE[index % PALETTE.length];
	const isRight = index % 2 === 0;
	const items = sectionBranches(surah, section);
	const pages = [...new Set(items.map((i) => i.page.page))];
	const pageRange = pages.length === 1 ? `صفحة ${pages[0]}` : `الصفحات ${pages[0]}–${pages[pages.length - 1]}`;

	return (
		<li className='relative pr-12 md:grid md:grid-cols-2 md:gap-12 md:pr-0'>
			<span
				aria-hidden
				className={cn(
					'absolute right-5 top-4 z-10 flex h-9 w-9 translate-x-1/2 items-center justify-center rounded-full text-lg shadow-md ring-4 ring-card md:right-1/2',
					color.dot,
				)}
			>
				{section.emoji}
			</span>

			<div
				className={cn(
					'relative rounded-2xl border-2 bg-card p-5 shadow-xs',
					color.border,
					'before:absolute before:top-8 before:-right-7 before:h-0.5 before:w-7',
					color.line,
					isRight ? 'md:col-start-1 md:before:-left-6 md:before:right-auto md:before:w-6' : 'md:col-start-2 md:before:-right-6 md:before:w-6',
				)}
			>
				<p className='text-xs font-medium text-muted-foreground'>القسم {index + 1}</p>
				<h3 className='mt-1 text-lg font-bold leading-8'>{section.title}</h3>
				<div className='mt-2 flex flex-wrap gap-2 text-xs font-semibold tabular-nums'>
					<span className={cn('rounded-full px-2.5 py-0.5', color.soft, color.text)}>{ayahLabel(section.from, section.to)}</span>
					<span className='rounded-full border px-2.5 py-0.5 text-muted-foreground'>{pageRange}</span>
				</div>

				<ul className='list-none mt-4 flex flex-wrap gap-2'>
					{items.map(({ page, branch }) => (
						<li key={`${page.page}-${branch.title}`}>
							<Link
								href={pageHref(surah, page.page)}
								className='inline-flex items-center gap-1.5 rounded-lg border bg-background px-2.5 py-1 text-sm transition-colors hover:bg-accent'
								title={`صفحة ${page.page} · ${ayahLabel(branch.from, branch.to)}`}
							>
								<span aria-hidden>{branch.emoji}</span>
								{branch.title}
								<span className='text-xs text-muted-foreground tabular-nums'>ص{page.page}</span>
							</Link>
						</li>
					))}
				</ul>
			</div>
		</li>
	);
}

/** Whole-surah mind map: the surah in the center and its big sections as branches. */
export default function SurahOverview({ surah }: { surah: SurahMap }) {
	const data = useSurahAyat(surah.slug);
	const firstPage = surah.pages[0].page;
	const lastPage = surah.pages[surah.pages.length - 1].page;
	const juz = data.status === 'ready' ? [...new Set(data.ayat.map((a) => a.j))] : null;

	const facts = [
		{ label: 'نوعها', value: surah.revelation },
		{ label: 'عدد الآيات', value: surah.ayahCount },
		{ label: 'الصفحات', value: `${firstPage}–${lastPage}` },
		{ label: 'الأجزاء', value: juz ? (juz.length === 1 ? juz[0] : `${juz[0]}–${juz[juz.length - 1]}`) : '…' },
	];

	return (
		<div dir='rtl' className='flex flex-col gap-8 text-right'>
			<header className='flex flex-col gap-3 border-b pb-6'>
				<span className='w-fit rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400'>
					شرح السورة ككل
				</span>
				<h1 className='text-2xl font-bold leading-relaxed md:text-3xl'>عن ماذا تتحدث {surah.name}؟</h1>
				<p className='leading-8 text-muted-foreground'>
					قسّمنا السورة إلى أقسام كبيرة حسب ترتيب الآيات. داخل كل قسم موضوعات صفحاته، واضغط على أي موضوع لتفتح خارطة الصفحة مع الآيات
					والتفسير.
				</p>
				<dl className='mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4'>
					{facts.map((f) => (
						<div key={f.label} className='rounded-xl border bg-muted/30 px-4 py-3'>
							<dt className='text-xs text-muted-foreground'>{f.label}</dt>
							<dd className='text-lg font-bold tabular-nums'>{f.value}</dd>
						</div>
					))}
				</dl>
			</header>

			<section aria-label='خارطة السورة' className='flex flex-col items-center'>
				<div className='relative z-10 w-full max-w-xl rounded-3xl bg-linear-to-br from-emerald-500 to-sky-500 p-0.5 shadow-lg'>
					<div className='flex flex-col items-center gap-2 rounded-[1.4rem] bg-card px-6 py-6 text-center'>
						<span className='text-4xl' aria-hidden>
							📖
						</span>
						<h2 className='text-2xl font-bold'>{surah.name}</h2>
						<p className='leading-8 text-muted-foreground'>{surah.theme}</p>
					</div>
				</div>

				<ol className='list-none relative flex w-full flex-col gap-6 pt-8 before:absolute before:bottom-6 before:right-5 before:top-0 before:w-0.5 before:translate-x-1/2 before:bg-border md:before:right-1/2'>
					{surah.sections.map((section, i) => (
						<SectionCard key={section.from} surah={surah} section={section} index={i} />
					))}
				</ol>
			</section>

			<Link
				href={pageHref(surah, firstPage)}
				className='inline-flex w-fit items-center gap-2 self-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90'
			>
				<BookOpenText className='h-4 w-4' /> ابدأ من الصفحة {firstPage}
				<ArrowLeft className='h-4 w-4' />
			</Link>

			<aside className='flex gap-3 rounded-xl border border-sky-500/30 bg-sky-500/5 p-4 text-sm leading-7 text-muted-foreground'>
				<ShieldCheck className='mt-1 h-5 w-5 shrink-0 text-sky-600' />
				<p>
					تقسيم السورة هنا تنظيمي لتسهيل الفهم، وموضوعات كل قسم هي نفسها فروع خرائط الصفحات المأخوذة من الآيات والتفسير الميسر. الدليل
					الكامل (نص الآيات والتفسير) موجود داخل خارطة كل صفحة.
				</p>
			</aside>
		</div>
	);
}
