import Link from 'next/link';
import { ArrowLeft, BookOpenText, Map, Network, Repeat, Rows3, ShieldCheck } from 'lucide-react';
import { buildHref } from '@/components/Learn/navigation';
import { edgesParam, hasMutashabihat, mutashabihatParam, pageParam, quranConfig, surahParam, surahs } from './data';

const steps = [
	{ icon: Network, title: 'الفكرة الكبيرة', text: 'في وسط كل خارطة جملة واحدة تلخّص ماذا تتحدث عنه الصفحة.' },
	{ icon: BookOpenText, title: 'الفروع', text: 'كل فرع مجموعة آيات متتالية تتكلم عن فكرة واحدة، بنقاط قصيرة وسهلة.' },
	{ icon: ShieldCheck, title: 'الدليل', text: 'تحت كل فرع: نص الآيات من المصحف وتفسيرها من التفسير الميسر.' },
];

export default function QuranOverview() {
	return (
		<div dir='rtl' className='flex flex-col gap-10 text-right'>
			<section className='relative overflow-hidden rounded-2xl border bg-card p-8 md:p-10'>
				<div
					aria-hidden
					className='pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-gradient-radial from-emerald-500/15 to-transparent'
				/>
				<p className='flex items-center gap-2 text-sm font-medium text-muted-foreground'>
					<BookOpenText className='h-4 w-4' /> خرائط ذهنية لصفحات المصحف
				</p>
				<h1 className='mt-2 text-3xl font-bold leading-relaxed md:text-4xl'>ماذا تتحدث عنه كل صفحة من القرآن الكريم؟</h1>
				<p className='mt-3 max-w-2xl leading-8 text-muted-foreground'>
					هذا ليس تفسيرًا، بل خارطة بسيطة لموضوعات كل صفحة من صفحات مصحف المدينة، تساعد الصغير والكبير على فهم ترتيب الأفكار في الصفحة قبل
					قراءتها أو حفظها. كل كلمة في الخارطة مأخوذة من الآيات نفسها أو من التفسير الميسر.
				</p>
			</section>

			<section className='grid gap-4 md:grid-cols-3'>
				{steps.map(({ icon: Icon, title, text }) => (
					<div key={title} className='rounded-xl border bg-card p-5'>
						<span className='flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'>
							<Icon className='h-5 w-5' />
						</span>
						<h2 className='mt-3 font-semibold'>{title}</h2>
						<p className='mt-1 text-sm leading-7 text-muted-foreground'>{text}</p>
					</div>
				))}
			</section>

			{surahs.map((surah) => (
				<section key={surah.slug} className='flex flex-col gap-4'>
					<div className='flex flex-wrap items-center justify-between gap-3'>
						<div className='flex flex-col gap-1'>
							<h2 className='text-2xl font-bold'>{surah.name}</h2>
							<p className='text-sm text-muted-foreground'>
								{surah.revelation} · {surah.ayahCount} آية · من صفحة {surah.pages[0].page} إلى {surah.pages[surah.pages.length - 1].page}
							</p>
						</div>
						<div className='flex flex-wrap gap-2'>
							<Link
								href={buildHref(quranConfig, surahParam(surah))}
								className='inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90'
							>
								<Map className='h-4 w-4' /> شرح السورة ككل
							</Link>
							<Link
								href={buildHref(quranConfig, edgesParam(surah))}
								className='inline-flex items-center gap-2 rounded-lg border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-accent'
							>
								<Rows3 className='h-4 w-4' /> بداية ونهاية كل صفحة
							</Link>
							{hasMutashabihat(surah) && (
								<Link
									href={buildHref(quranConfig, mutashabihatParam(surah))}
									className='inline-flex items-center gap-2 rounded-lg border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-accent'
								>
									<Repeat className='h-4 w-4' /> المتشابهات والألفاظ المكررة
								</Link>
							)}
						</div>
					</div>
					<ol className='list-none grid gap-3 sm:grid-cols-2 xl:grid-cols-3'>
						{surah.pages.map((page) => (
							<li key={page.page}>
								<Link
									href={buildHref(quranConfig, pageParam(surah, page))}
									className='group flex h-full items-start gap-3 rounded-xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:shadow-md'
								>
									<span className='flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-muted text-lg' aria-hidden>
										{page.emoji}
									</span>
									<span className='min-w-0 flex-1'>
										<span className='block text-xs text-muted-foreground tabular-nums'>
											صفحة {page.page} · {page.branches.length} فروع
										</span>
										<span className='mt-0.5 block font-medium leading-7'>{page.theme}</span>
									</span>
									<ArrowLeft className='mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1' />
								</Link>
							</li>
						))}
					</ol>
				</section>
			))}

			<p className='rounded-xl border border-dashed p-4 text-center text-sm text-muted-foreground'>
				بقية السور ستُضاف تباعًا بنفس الطريقة إن شاء الله.
			</p>
		</div>
	);
}
