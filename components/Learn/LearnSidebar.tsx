'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ChevronDown, Search, X } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { buildHref } from './navigation';
import type { LearnConfig } from './types';

interface LearnSidebarProps extends LearnConfig {
	/** Called after an item is chosen (used to close the mobile sheet). */
	onNavigate?: () => void;
}

export default function LearnSidebar({ groups: allGroups, onNavigate, searchPlaceholder = 'Search...', ...config }: LearnSidebarProps) {
	const searchParams = useSearchParams();
	const activeParam = searchParams?.get(config.paramKey) ?? null;
	const activeCategory = allGroups.find((g) => g.items.some((q) => q.param === activeParam))?.category.id;

	const [query, setQuery] = useState('');
	// Groups the user opened/closed by hand; otherwise only the active item's group is open
	const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
	const searchRef = useRef<HTMLInputElement>(null);
	const activeRef = useRef<HTMLAnchorElement>(null);

	// Keep the active item visible inside the sidebar
	useEffect(() => {
		activeRef.current?.scrollIntoView({ block: 'nearest' });
	}, [activeParam]);

	// "/" focuses the search box
	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			const target = e.target as HTMLElement;
			if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(target.tagName) && !target.isContentEditable) {
				e.preventDefault();
				searchRef.current?.focus();
			}
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, []);

	const normalized = query.trim().toLowerCase();
	const groups = useMemo(() => {
		if (!normalized) return allGroups;
		return allGroups
			.map((g) => ({
				...g,
				items: g.category.label.toLowerCase().includes(normalized)
					? g.items
					: g.items.filter((q) => q.title.toLowerCase().includes(normalized) || q.param.includes(normalized)),
			}))
			.filter((g) => g.items.length > 0);
	}, [normalized, allGroups]);

	const resultsCount = groups.reduce((sum, g) => sum + g.items.length, 0);

	return (
		<nav aria-label={config.rootLabel} dir={config.dir} className='flex h-full min-h-0 flex-col'>
			<div className='border-b p-3'>
				<div className='relative'>
					<Search className='pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
					<input
						ref={searchRef}
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
						placeholder={searchPlaceholder}
						aria-label={searchPlaceholder}
						className='h-9 w-full rounded-md border bg-background ps-9 pe-9 text-sm outline-hidden transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/30'
					/>
					{query ? (
						<button
							type='button'
							onClick={() => setQuery('')}
							className='absolute end-2 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:text-foreground'
							aria-label='Clear search'
						>
							<X className='h-4 w-4' />
						</button>
					) : (
						<kbd className='pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 rounded-sm border bg-muted px-1.5 font-mono text-[10px] text-muted-foreground'>
							/
						</kbd>
					)}
				</div>
				{normalized && (
					<p className='mt-2 px-1 text-xs text-muted-foreground'>
						{resultsCount} result{resultsCount === 1 ? '' : 's'}
					</p>
				)}
			</div>

			<ScrollArea dir={config.dir} className='min-h-0 flex-1'>
				<div className='flex flex-col gap-1 p-2'>
					{groups.length === 0 && (
						<p className='px-3 py-8 text-center text-sm text-muted-foreground'>Nothing matches “{query}”.</p>
					)}

					{groups.map(({ category, items }) => {
						const Icon = category.icon;
						const isOpen = Boolean(normalized) || (openGroups[category.id] ?? category.id === activeCategory);

						return (
							<div key={category.id}>
								<button
									type='button'
									onClick={() => setOpenGroups((prev) => ({ ...prev, [category.id]: !isOpen }))}
									aria-expanded={isOpen}
									className='group flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-start text-sm font-semibold transition-colors hover:bg-accent'
								>
									<span className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-md', category.accent)}>
										<Icon className='h-3.5 w-3.5' />
									</span>
									<span className='flex-1 truncate'>{category.label}</span>
									{category.badge && (
										<span className='rounded-full bg-primary px-1.5 py-px text-[10px] font-medium uppercase tracking-wide text-primary-foreground'>
											{category.badge}
										</span>
									)}
									<span className='text-xs font-normal tabular-nums text-muted-foreground'>{items.length}</span>
									<ChevronDown
										className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', !isOpen && '-rotate-90 rtl:rotate-90')}
									/>
								</button>

								{isOpen && (
									<ul className='mb-2 ms-4.75 mt-0.5 flex list-none flex-col border-s'>
										{items.map((q, i) => {
											const isActive = q.param === activeParam;
											return (
												<li key={q.id}>
													<Link
														ref={isActive ? activeRef : undefined}
														href={buildHref(config, q.param)}
														onClick={onNavigate}
														aria-current={isActive ? 'page' : undefined}
														className={cn(
															'-ms-px flex gap-2 border-s-2 py-1.5 ps-3 pe-2 text-[13px] leading-snug transition-colors',
															isActive
																? 'border-primary bg-accent font-medium text-foreground'
																: 'border-transparent text-muted-foreground hover:border-muted-foreground/40 hover:text-foreground',
														)}
													>
														{category.isTrack && config.numbered !== false && (
															<span className='w-5 shrink-0 font-mono text-[11px] tabular-nums opacity-60'>
																{String(i + 1).padStart(2, '0')}
															</span>
														)}
														<span className='line-clamp-2'>{q.title}</span>
													</Link>
												</li>
											);
										})}
									</ul>
								)}
							</div>
						);
					})}
				</div>
			</ScrollArea>
		</nav>
	);
}
