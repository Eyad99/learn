import Link from 'next/link';
import { ArrowRight, BookOpen, GraduationCap, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import { groupedQuestions, orderedQuestions, questionHref } from './navigation';

const Overview = () => {
	const tracks = groupedQuestions.filter((g) => g.category.isTrack);
	const topics = groupedQuestions.filter((g) => !g.category.isTrack);

	const stats = [
		{ icon: BookOpen, label: 'Topics', value: orderedQuestions.length },
		{ icon: Layers, label: 'Categories', value: groupedQuestions.length },
		{ icon: GraduationCap, label: 'Learning tracks', value: tracks.length },
	];

	return (
		<div className='flex flex-col gap-10'>
			<section className='relative overflow-hidden rounded-2xl border bg-card p-8 md:p-10'>
				<div
					aria-hidden
					className='pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-radial from-primary/10 to-transparent'
				/>
				<p className='text-sm font-medium text-muted-foreground'>Interview prep & learning hub</p>
				<h1 className='mt-2 text-3xl font-bold tracking-tight md:text-4xl'>Questions & Learning Tracks</h1>
				<p className='mt-3 max-w-2xl leading-7 text-muted-foreground'>
					Short, focused answers to common frontend & backend interview questions, plus step-by-step tracks that take you from zero
					to production with Node.js, Express.js and MySQL.
				</p>
				<div className='mt-6 flex flex-wrap gap-3'>
					{stats.map(({ icon: Icon, label, value }) => (
						<div key={label} className='flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm'>
							<Icon className='h-4 w-4 text-muted-foreground' />
							<span className='font-semibold tabular-nums'>{value}</span>
							<span className='text-muted-foreground'>{label}</span>
						</div>
					))}
				</div>
			</section>

			<section className='flex flex-col gap-4'>
				<h2 className='text-xl font-semibold'>Learning tracks</h2>
				<div className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
					{tracks.map(({ category, items }) => {
						const Icon = category.icon;
						return (
							<Link
								key={category.id}
								href={questionHref(items[0].param)}
								className='group flex flex-col rounded-xl border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg'
							>
								<div className='flex items-center gap-3'>
									<span className={cn('flex h-10 w-10 items-center justify-center rounded-lg', category.accent)}>
										<Icon className='h-5 w-5' />
									</span>
									<div>
										<h3 className='font-semibold'>{category.label}</h3>
										<p className='text-xs text-muted-foreground'>{items.length} lessons</p>
									</div>
								</div>
								<p className='mt-4 text-sm leading-6 text-muted-foreground'>{category.description}</p>
								<ol className='mt-4 flex flex-col gap-1.5 text-sm'>
									{items.slice(0, 4).map((q, i) => (
										<li key={q.id} className='flex gap-2 text-muted-foreground'>
											<span className='font-mono text-xs leading-5 opacity-60'>{String(i + 1).padStart(2, '0')}</span>
											<span className='truncate'>{q.title}</span>
										</li>
									))}
									<li className='pl-6 text-xs text-muted-foreground'>+ {items.length - 4} more</li>
								</ol>
								<span className='mt-5 inline-flex items-center gap-1 text-sm font-medium'>
									Start the track <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
								</span>
							</Link>
						);
					})}
				</div>
			</section>

			<section className='flex flex-col gap-4'>
				<h2 className='text-xl font-semibold'>Browse by topic</h2>
				<div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
					{topics.map(({ category, items }) => {
						const Icon = category.icon;
						return (
							<Link
								key={category.id}
								href={questionHref(items[0].param)}
								className='group flex gap-4 rounded-xl border bg-card p-5 transition-colors hover:bg-accent/60'
							>
								<span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', category.accent)}>
									<Icon className='h-4 w-4' />
								</span>
								<div className='min-w-0'>
									<div className='flex items-baseline gap-2'>
										<h3 className='font-semibold'>{category.label}</h3>
										<span className='text-xs tabular-nums text-muted-foreground'>{items.length}</span>
									</div>
									<p className='mt-1 text-sm leading-6 text-muted-foreground'>{category.description}</p>
								</div>
							</Link>
						);
					})}
				</div>
			</section>
		</div>
	);
};

export default Overview;
