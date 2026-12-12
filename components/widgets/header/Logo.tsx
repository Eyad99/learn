import { cn } from '@/lib/utils';

/** The brand mark: a rounded tile with code brackets and an accent spark. Inherits the text color, so it adapts to light / dark mode. */
export function LogoMark({ className }: { className?: string }) {
	return (
		<svg viewBox='0 0 32 32' className={cn('h-8 w-8', className)} aria-hidden>
			<defs>
				<linearGradient id='logo-spark' x1='0' y1='0' x2='1' y2='1'>
					<stop offset='0%' stopColor='#34d399' />
					<stop offset='100%' stopColor='#38bdf8' />
				</linearGradient>
			</defs>
			<rect x='1' y='1' width='30' height='30' rx='8' className='fill-foreground' />
			<path
				d='M12 11 7.5 16l4.5 5M20 11l4.5 5-4.5 5M17.5 9.5l-3 13'
				fill='none'
				strokeWidth='2.4'
				strokeLinecap='round'
				strokeLinejoin='round'
				className='stroke-background'
			/>
			<circle cx='26' cy='6' r='3.5' fill='url(#logo-spark)' className='stroke-background' strokeWidth='1.5' />
		</svg>
	);
}

/** Mark + wordmark used in the header. */
export default function Logo({ className }: { className?: string }) {
	return (
		<span className={cn('flex items-center gap-2.5', className)}>
			<LogoMark />
			<span className='flex flex-col leading-none'>
				<span className='text-[15px] font-bold tracking-tight'>
					Eyad<span className='text-muted-foreground'>.learn</span>
				</span>
				<span className='mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground'>Dev hub</span>
			</span>
		</span>
	);
}
