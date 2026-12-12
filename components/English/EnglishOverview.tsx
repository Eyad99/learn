import Link from 'next/link';
import { ArrowRight, BookOpen, Languages, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { buildHref, flattenGroups } from '@/components/Learn/navigation';
import { englishConfig, englishGroups } from './data';

export default function EnglishOverview() {
	const lessons = flattenGroups(englishGroups);
	const first = lessons[0];

	return (
		<div className='flex flex-col gap-10'>
			<section className='relative overflow-hidden rounded-2xl border bg-card p-8 md:p-10'>
				<div
					aria-hidden
					className='pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gradient-radial from-emerald-500/15 to-transparent'
				/>
				<p className='flex items-center gap-2 text-sm font-medium text-muted-foreground'>
					<Languages className='h-4 w-4' /> Learning track
				</p>
				<h1 className='mt-2 text-3xl font-bold tracking-tight md:text-4xl'>English from Scratch</h1>
				<p className='mt-3 max-w-2xl leading-7 text-muted-foreground'>
					Grammar and vocabulary, step by step, explained in Arabic with plenty of English examples, common mistakes and short
					exercises. Start at lesson one or jump to any topic.
				</p>
				<div className='mt-6 flex flex-wrap items-center gap-3'>
					<Link
						href={buildHref(englishConfig, first.param)}
						className='inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90'
					>
						Start lesson 1 <ArrowRight className='h-4 w-4' />
					</Link>
					<span className='flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm'>
						<BookOpen className='h-4 w-4 text-muted-foreground' />
						<span className='font-semibold tabular-nums'>{lessons.length}</span>
						<span className='text-muted-foreground'>lessons</span>
					</span>
					<span className='flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm'>
						<Target className='h-4 w-4 text-muted-foreground' />
						<span className='text-muted-foreground'>Beginner → Upper-intermediate</span>
					</span>
				</div>
			</section>

			<section className='flex flex-col gap-4'>
				<h2 className='text-xl font-semibold'>The path</h2>
				<ol className='grid gap-4 md:grid-cols-2'>
					{englishGroups.map(({ category, items }, index) => {
						const Icon = category.icon;
						return (
							<li key={category.id}>
								<Link
									href={buildHref(englishConfig, items[0].param)}
									className='group flex h-full flex-col rounded-xl border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg'
								>
									<div className='flex items-center gap-3'>
										<span className={cn('flex h-10 w-10 items-center justify-center rounded-lg', category.accent)}>
											<Icon className='h-5 w-5' />
										</span>
										<div>
											<p className='text-xs font-medium text-muted-foreground'>Step {index + 1}</p>
											<h3 className='font-semibold'>{category.label}</h3>
										</div>
										<span className='ml-auto text-xs tabular-nums text-muted-foreground'>{items.length} lessons</span>
									</div>
									<p className='mt-4 text-sm leading-6 text-muted-foreground'>{category.description}</p>
									<div className='mt-4 flex flex-wrap gap-1.5'>
										{items.slice(0, 5).map((lesson) => (
											<span key={lesson.id} className='rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground'>
												{lesson.title}
											</span>
										))}
										{items.length > 5 && <span className='px-1 py-0.5 text-xs text-muted-foreground'>+{items.length - 5}</span>}
									</div>
									<span className='mt-5 inline-flex items-center gap-1 text-sm font-medium'>
										Open <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
									</span>
								</Link>
							</li>
						);
					})}
				</ol>
			</section>
		</div>
	);
}
