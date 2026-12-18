'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ListTree } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import LearnContent from './LearnContent';
import LearnSidebar from './LearnSidebar';
import { getItemContext } from './navigation';
import type { LearnConfig } from './types';

/** Topic browser for small screens: a button that opens the sidebar in a sheet. */
function LearnMobileNav({ side = 'left', ...config }: LearnConfig & { title: string; side?: 'left' | 'right' }) {
	const [open, setOpen] = useState(false);
	const context = getItemContext(config.groups, useSearchParams()?.get(config.paramKey) ?? null);

	return (
		<Sheet open={open} onOpenChange={setOpen}>
			<SheetTrigger asChild>
				<button type='button' className='flex w-full items-center gap-3 rounded-xl border bg-card px-4 py-3 text-left text-sm shadow-xs'>
					<ListTree className='h-4 w-4 shrink-0 text-muted-foreground' />
					<span className='min-w-0 flex-1'>
						<span className='block text-xs text-muted-foreground'>{context ? context.group.category.label : 'Browse'}</span>
						<span className='block truncate font-medium'>{context ? context.item.title : config.title}</span>
					</span>
				</button>
			</SheetTrigger>
			<SheetContent side={side} className='flex w-[88vw] max-w-sm flex-col gap-0 p-0'>
				<div className='border-b px-4 py-3 pr-12'>
					<SheetTitle className='text-base'>{config.rootLabel}</SheetTitle>
					<SheetDescription className='text-xs'>{config.title}</SheetDescription>
				</div>
				<div className='min-h-0 flex-1'>
					<LearnSidebar {...config} onNavigate={() => setOpen(false)} />
				</div>
			</SheetContent>
		</Sheet>
	);
}

function ContentSkeleton() {
	return (
		<div className='flex flex-col gap-4' aria-busy='true'>
			<div className='h-5 w-48 animate-pulse rounded-sm bg-muted' />
			<div className='h-[60vh] animate-pulse rounded-2xl border bg-card' />
		</div>
	);
}

interface LearnLayoutProps extends LearnConfig {
	/** Title used in the mobile browser when nothing is selected. */
	title: string;
	overview: React.ReactNode;
	/** Which side the sidebar sits on (right for Arabic sections). Defaults to left. */
	sidebarSide?: 'left' | 'right';
}

/** Sidebar + content layout shared by the Questions and English sections. */
export default function LearnLayout({ overview, title, sidebarSide = 'left', ...config }: LearnLayoutProps) {
	return (
		<div className={cn('flex gap-6 px-4 pb-16 pt-4 xl:gap-8', sidebarSide === 'right' && 'flex-row-reverse')}>
			<aside className='hidden w-72 shrink-0 lg:block xl:w-80'>
				<div className='sticky top-20 h-[calc(100vh-6rem)] overflow-hidden rounded-xl border bg-card shadow-xs'>
					<Suspense>
						<LearnSidebar {...config} />
					</Suspense>
				</div>
			</aside>

			<main className='min-w-0 flex-1'>
				<div className='mb-4 lg:hidden'>
					<Suspense>
						<LearnMobileNav {...config} title={title} side={sidebarSide} />
					</Suspense>
				</div>

				<Suspense fallback={<ContentSkeleton />}>
					<LearnContent {...config} overview={overview} />
				</Suspense>
			</main>
		</div>
	);
}
