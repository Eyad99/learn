'use client';

import Link from 'next/link';
import Logo, { LogoMark } from './Logo';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { signOut, useSession } from 'next-auth/react';
import { MenuIcon } from 'lucide-react';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { ModeToggle } from '@/components/mode-toggle';
import { Button } from '@/components/ui/button';

type NavItem = {
	href: string;
	label: string;
	/** Decides whether the link is highlighted for the current URL. */
	isActive: (pathname: string, qs: string | null) => boolean;
};

const isTrack = (qs: string | null) => ['node-', 'express-', 'mysql-'].some((prefix) => qs?.startsWith(prefix));

const navLinks: NavItem[] = [
	{ href: '/', label: 'Home', isActive: (p) => p === '/' },
	{ href: '/questions', label: 'Questions', isActive: (p, qs) => p === '/questions' && !isTrack(qs) },
	{ href: '/questions?qs=node-intro', label: 'Node.js', isActive: (p, qs) => p === '/questions' && !!qs?.startsWith('node-') },
	{ href: '/questions?qs=express-intro', label: 'Express', isActive: (p, qs) => p === '/questions' && !!qs?.startsWith('express-') },
	{ href: '/questions?qs=mysql-intro', label: 'MySQL', isActive: (p, qs) => p === '/questions' && !!qs?.startsWith('mysql-') },
	{ href: '/technologies', label: 'Technologies', isActive: (p) => p.startsWith('/technologies') },
	{ href: '/english', label: 'English', isActive: (p) => p.startsWith('/english') },
	{ href: '/quran', label: 'القرآن', isActive: (p) => p.startsWith('/quran') },
];

function NavLink({ href, label, isActive }: NavItem) {
	const pathname = usePathname();
	const qs = useSearchParams().get('qs');
	const active = isActive(pathname, qs);
	return (
		<Link
			href={href}
			aria-current={active ? 'page' : undefined}
			className={`transition-colors hover:text-foreground/80 ${active ? 'font-medium text-foreground' : 'text-foreground/60'}`}
			prefetch={false}
		>
			{label}
		</Link>
	);
}

/** useSearchParams needs a Suspense boundary so the rest of the page can still be prerendered. */
function NavLinks() {
	return (
		<Suspense fallback={navLinks.map((link) => <span key={link.href} className='text-foreground/60'>{link.label}</span>)}>
			{navLinks.map((link) => (
				<NavLink key={link.href} {...link} />
			))}
		</Suspense>
	);
}

export default function Header() {
	const { data: session } = useSession();

	return (
		<header className='fixed top-0 left-0 w-full shadow-md z-50 bg-gray-50 dark:bg-secondary flex items-center justify-between h-16 px-4 md:px-6'>
			{/* // <header className='flex sticky top-0 shadow-md z-10 bg-gray-50 dark:bg-secondary  items-center justify-between h-16 px-4 md:px-6'> */}
			{/* Small Screen Navigation */}
			<Sheet>
				<SheetTrigger asChild>
					<Button variant='outline' size='icon' className='lg:hidden'>
						<MenuIcon className='h-6 w-6' />
						<span className='sr-only'>Toggle navigation menu</span>
					</Button>
				</SheetTrigger>
				<SheetContent side='left'>
					<SheetTitle className='sr-only'>Navigation</SheetTitle>
					<Link href='/' className='mr-6 flex items-center' prefetch={false}>
						<Logo />
					</Link>

					<nav className='grid gap-2 py-6'>
						<NavLinks />
					</nav>
				</SheetContent>
			</Sheet>

			{/* Small Screen Logo */}
			<Link href='/' className='lg:hidden' aria-label='Home'>
				<LogoMark />
			</Link>

			{/* Large Screen Navigation */}
			<nav className='hidden lg:flex md:gap-6 items-center'>
				<Link href='/' prefetch={true}>
					<Logo />
					<span className='sr-only'>Home</span>
				</Link>
				<NavLinks />
			</nav>

			{/* User Authentication & Mode Toggle */}
			<div className='flex items-center space-x-4'>
				{session?.user ? (
					<Button onClick={() => signOut()} variant='outline' className='px-4 py-2 rounded-md text-sm font-medium'>
						Logout
					</Button>
				) : (
					<Link href='/login'>
						<Button variant='outline' className='px-4 py-2 rounded-md text-sm font-medium'>
							Login
						</Button>
					</Link>
				)}
				<ModeToggle />
			</div>
		</header>
	);
}
