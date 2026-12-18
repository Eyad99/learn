'use client';

import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { quranFont } from './fonts';
import { getAllPageEdges } from './pageEdges';
import { useSurahAyat } from './useSurahAyat';
import type { SurahMap } from './types';

/** "أطراف الصفحات": how every page of the surah begins and ends — handy for memorizing and revising. */
export default function PageEdgesList({ surah }: { surah: SurahMap }) {
	const data = useSurahAyat(surah.slug);
	const edges = data.status === 'ready' ? getAllPageEdges(data.ayat) : null;
	const themes = new Map(surah.pages.map((p) => [p.page, p.theme]));

	return (
		<div dir='rtl' className='flex flex-col gap-6 text-right'>
			<header className='flex flex-col gap-3 border-b pb-6'>
				<span className='w-fit rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400'>
					{surah.name}
				</span>
				<h1 className='text-2xl font-bold leading-relaxed md:text-3xl'>بداية ونهاية كل صفحة</h1>
				<p className='leading-8 text-muted-foreground'>
					أول كلمات كل صفحة وآخر كلماتها في مصحف المدينة، كما هي في المصحف. مفيدة للحفظ والمراجعة وربط الصفحات ببعضها. اضغط على أي صفحة
					لتفتح خارطتها.
				</p>
			</header>

			{data.status === 'error' && <p className='text-sm text-red-600'>تعذّر تحميل نص الآيات. أعد تحميل الصفحة.</p>}

			{!edges && data.status === 'loading' && (
				<div className='flex flex-col gap-3' aria-busy='true'>
					{Array.from({ length: 6 }, (_, i) => (
						<div key={i} className='h-24 animate-pulse rounded-xl bg-muted' />
					))}
				</div>
			)}

			{edges && (
				<ol className='list-none flex flex-col gap-3'>
					{edges.map((e) => (
						<li key={e.page}>
							<Link
								href={`/quran?page=${surah.slug}-${e.page}`}
								className='group flex flex-col gap-3 rounded-xl border bg-card p-4 transition-colors hover:bg-accent/50 md:flex-row md:items-center md:gap-5'
							>
								<span className='flex shrink-0 items-center gap-3 md:w-40 md:flex-col md:items-start md:gap-0.5'>
									<span className='text-lg font-bold tabular-nums'>صفحة {e.page}</span>
									<span className='text-xs text-muted-foreground tabular-nums'>
										{e.firstAyah === e.lastAyah ? `الآية ${e.firstAyah}` : `الآيات ${e.firstAyah}–${e.lastAyah}`}
									</span>
								</span>

								<span className='grid min-w-0 flex-1 gap-2 sm:grid-cols-2'>
									<span className='rounded-lg border border-emerald-500/30 bg-emerald-500/5 px-3 py-2'>
										<span className='block text-xs font-semibold text-emerald-700 dark:text-emerald-400'>
											▶ تبدأ بـ (الآية {e.firstAyah})
										</span>
										<span className={cn(quranFont.className, 'block text-xl leading-[2.2]')}>﴿{e.start}…﴾</span>
									</span>
									<span className='rounded-lg border border-rose-500/30 bg-rose-500/5 px-3 py-2'>
										<span className='block text-xs font-semibold text-rose-700 dark:text-rose-400'>■ تنتهي بـ (الآية {e.lastAyah})</span>
										<span className={cn(quranFont.className, 'block text-xl leading-[2.2]')}>﴿…{e.end}﴾</span>
									</span>
								</span>

								<span className='flex items-center justify-between gap-2 text-sm text-muted-foreground md:w-56 md:flex-col md:items-start'>
									<span className='line-clamp-2 leading-6'>{themes.get(e.page)}</span>
									<ArrowLeft className='h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-1' />
								</span>
							</Link>
						</li>
					))}
				</ol>
			)}

			<aside className='flex gap-3 rounded-xl border border-sky-500/30 bg-sky-500/5 p-4 text-sm leading-7 text-muted-foreground'>
				<ShieldCheck className='mt-1 h-5 w-5 shrink-0 text-sky-600' />
				<p>الكلمات منقولة آليًا من نص المصحف بالرسم العثماني وحسب ترقيم صفحات مصحف المدينة، دون أي تعديل.</p>
			</aside>
		</div>
	);
}
