'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, SearchX } from 'lucide-react';
import { cn } from '@/lib/utils';
import { buildHref, getItemContext } from './navigation';
import type { LearnConfig, LearnItem } from './types';

function PagerCard({ item, href, direction, label }: { item: LearnItem; href: string; direction: 'prev' | 'next'; label: string }) {
	const isNext = direction === 'next';
	return (
		<Link
			href={href}
			className={cn(
				'group flex flex-1 flex-col gap-1 rounded-xl border bg-card p-4 transition-colors hover:bg-accent/60',
				isNext ? 'items-end text-end' : 'items-start text-start',
			)}
		>
			<span className='flex items-center gap-1 text-xs text-muted-foreground'>
				{!isNext && <ArrowLeft className='h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5 rtl:rotate-180' />}
				{label}
				{isNext && <ArrowRight className='h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180' />}
			</span>
			<span className='line-clamp-1 text-sm font-medium'>{item.title}</span>
		</Link>
	);
}

interface LearnContentProps extends LearnConfig {
	/** Rendered when no item is selected. */
	overview: React.ReactNode;
}

export default function LearnContent({
	groups,
	overview,
	itemNoun = 'Question',
	labels = { previous: 'Previous', next: 'Next' },
	...config
}: LearnContentProps) {
	const router = useRouter();
	const searchParams = useSearchParams();
	const param = searchParams?.get(config.paramKey) ?? null;
	const context = getItemContext(groups, param);
	const { basePath, paramKey } = config;
	const href = (p: string) => buildHref({ basePath, paramKey }, p);

	// Scroll to the top whenever the item changes
	useEffect(() => {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}, [param]);

	// ← / → keyboard navigation
	useEffect(() => {
		if (!context) return;
		const onKeyDown = (e: KeyboardEvent) => {
			const target = e.target as HTMLElement;
			if (['INPUT', 'TEXTAREA'].includes(target.tagName) || target.isContentEditable || target.closest('.cm-editor')) return;
			if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
			if (e.key === 'ArrowRight' && context.next) router.push(buildHref({ basePath, paramKey }, context.next.param));
			if (e.key === 'ArrowLeft' && context.prev) router.push(buildHref({ basePath, paramKey }, context.prev.param));
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [context, router, basePath, paramKey]);

	if (!param) return <>{overview}</>;

	if (!context) {
		return (
			<div className='flex flex-col items-center gap-3 rounded-2xl border bg-card px-6 py-20 text-center'>
				<SearchX className='h-10 w-10 text-muted-foreground' />
				<h2 className='text-xl font-semibold'>Page not found</h2>
				<p className='max-w-sm text-sm text-muted-foreground'>
					We couldn't find “{param}”. It may have been renamed. Pick something from the list or go back to the overview.
				</p>
				<Link href={config.basePath} className='mt-2 text-sm font-medium underline underline-offset-4'>
					Back to {config.rootLabel.toLowerCase()}
				</Link>
			</div>
		);
	}

	const { item, group, positionInGroup, prev, next } = context;
	const { category } = group;
	const Icon = category.icon;
	const total = group.items.length;
	const progress = Math.round((positionInGroup / total) * 100);

	return (
		<div className='flex flex-col gap-4'>
			{/* Meta bar */}
			<div className='flex items-center justify-between gap-4'>
				<div className='flex min-w-0 items-center gap-2 text-sm'>
					<Link href={config.basePath} className='text-muted-foreground transition-colors hover:text-foreground'>
						{config.rootLabel}
					</Link>
					<ChevronRight className='h-3.5 w-3.5 shrink-0 text-muted-foreground' />
					<span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-sm', category.accent)}>
						<Icon className='h-3 w-3' />
					</span>
					<span className='truncate font-medium'>{category.label}</span>
					{config.numbered !== false && (
						<span className='hidden shrink-0 text-muted-foreground sm:inline'>
							· {category.isTrack ? 'Lesson' : itemNoun} {positionInGroup} of {total}
						</span>
					)}
				</div>

				<div className='flex shrink-0 items-center gap-1'>
					<button
						type='button'
						disabled={!prev}
						onClick={() => prev && router.push(href(prev.param))}
						className='flex h-8 w-8 items-center justify-center rounded-md border bg-card transition-colors hover:bg-accent disabled:opacity-40'
						aria-label='Previous'
						title='Previous (←)'
					>
						<ChevronLeft className='h-4 w-4' />
					</button>
					<button
						type='button'
						disabled={!next}
						onClick={() => next && router.push(href(next.param))}
						className='flex h-8 w-8 items-center justify-center rounded-md border bg-card transition-colors hover:bg-accent disabled:opacity-40'
						aria-label='Next'
						title='Next (→)'
					>
						<ChevronRight className='h-4 w-4' />
					</button>
				</div>
			</div>

			{category.isTrack && (
				<div className='h-1 w-full overflow-hidden rounded-full bg-muted' aria-hidden>
					<div className='h-full rounded-full bg-primary transition-all duration-500' style={{ width: `${progress}%` }} />
				</div>
			)}

			{/* Content */}
			<article key={item.id} className='rounded-2xl border bg-card p-5 shadow-xs animate-in fade-in-0 duration-300 md:p-8 lg:p-10'>
				{typeof item.description === 'string' ? (
					<div className='flex flex-col gap-4'>
						<h4 className='text-3xl font-bold'>{item.title}</h4>
						<div className='leading-8 text-muted-foreground' dangerouslySetInnerHTML={{ __html: item.description }} />
					</div>
				) : (
					React.createElement(item.description)
				)}
			</article>

			{/* Pager */}
			<div dir={config.dir} className='flex flex-col gap-3 sm:flex-row'>
				{prev ? <PagerCard item={prev} href={href(prev.param)} direction='prev' label={labels.previous} /> : <div className='flex-1' />}
				{next ? <PagerCard item={next} href={href(next.param)} direction='next' label={labels.next} /> : <div className='flex-1' />}
			</div>
			<p className='hidden text-center text-xs text-muted-foreground lg:block'>
				Tip: use <kbd className='rounded-sm border bg-muted px-1 font-mono'>←</kbd>{' '}
				<kbd className='rounded-sm border bg-muted px-1 font-mono'>→</kbd> to move between pages and{' '}
				<kbd className='rounded-sm border bg-muted px-1 font-mono'>/</kbd> to search.
			</p>
		</div>
	);
}
