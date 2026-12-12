import Link from 'next/link';
import {
	ArrowRight,
	BookOpenCheck,
	Code2,
	FlaskConical,
	GraduationCap,
	Keyboard,
	Languages,
	MessageSquareText,
	MousePointerClick,
	Search,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import pkg from '@/package.json';
import { groupedQuestions } from '@/components/CComponents/QuestionsList/navigation';
import { englishGroups } from '@/components/English/data';
import { LogoMark } from '@/components/widgets/header/Logo';

const tracks = groupedQuestions.filter((g) => g.category.isTrack);
const topics = groupedQuestions.filter((g) => !g.category.isTrack);
const questionCount = topics.reduce((n, g) => n + g.items.length, 0);
const trackLessonCount = tracks.reduce((n, g) => n + g.items.length, 0);
const englishLessonCount = englishGroups.reduce((n, g) => n + g.items.length, 0);

const demos = [
	{ name: 'React Query', href: '/technologies/with-react-query' },
	{ name: 'Server Actions', href: '/technologies/server-action' },
	{ name: 'Server Components', href: '/technologies/users-server' },
	{ name: 'IndexedDB', href: '/technologies/indexed-db' },
	{ name: 'React Hook Form', href: '/technologies/react-hook-form' },
	{ name: 'Jest & Cypress', href: '/questions?qs=cypress-jest' },
];

const deps = { ...pkg.dependencies, ...pkg.devDependencies } as Record<string, string>;
const version = (name: string) => deps[name]?.replace(/^[\^~]/, '').split('.')[0];
const stack = [
	{ name: 'Next.js', v: version('next') },
	{ name: 'React', v: version('react') },
	{ name: 'TypeScript', v: version('typescript') },
	{ name: 'Tailwind CSS', v: version('tailwindcss') },
	{ name: 'TanStack Query', v: version('@tanstack/react-query') },
	{ name: 'Auth.js', v: version('next-auth') },
	{ name: 'Zustand', v: version('zustand') },
	{ name: 'CodeMirror', v: version('@uiw/react-codemirror') },
	{ name: 'Zod', v: version('zod') },
	{ name: 'Jest', v: version('jest') },
	{ name: 'Cypress', v: version('cypress') },
];

const features = [
	{
		icon: MessageSquareText,
		title: 'Interview questions',
		value: questionCount,
		unit: 'answers',
		text: `Short, focused answers across ${topics.length} topics: JavaScript, React, Next.js, the browser, CSS, performance, architecture and DevOps.`,
		href: '/questions',
		cta: 'Browse questions',
	},
	{
		icon: GraduationCap,
		title: 'Backend tracks',
		value: trackLessonCount,
		unit: 'lessons',
		text: 'Node.js, Express.js and MySQL from absolute zero to production, with real code you can copy and run.',
		href: '/questions?qs=node-intro',
		cta: 'Start with Node.js',
	},
	{
		icon: Languages,
		title: 'English from scratch',
		value: englishLessonCount,
		unit: 'lessons',
		text: 'Grammar and vocabulary step by step, explained in Arabic with examples, common mistakes and exercises.',
		href: '/english',
		cta: 'Learn English',
	},
	{
		icon: FlaskConical,
		title: 'Live technology demos',
		value: demos.length,
		unit: 'demos',
		text: 'Working examples of the patterns the answers talk about: data fetching, server actions, forms, storage and testing.',
		href: '/technologies',
		cta: 'Open the lab',
	},
];

const steps = [
	{ icon: Search, title: 'Pick a topic', text: 'Browse by category, follow a track in order, or press / and search.' },
	{ icon: BookOpenCheck, title: 'Read & copy', text: 'Arabic explanations with English code blocks you can copy in one click.' },
	{ icon: Keyboard, title: 'Keep going', text: 'Use ← and → to move between lessons; progress is shown for every track.' },
];

export default function Home() {
	return (
		<div className='flex flex-col gap-20 overflow-x-clip px-4 pb-20 pt-6 md:gap-28'>
			{/* Hero */}
			<section className='relative grid items-center gap-12 pt-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-14'>
				<div
					aria-hidden
					className='pointer-events-none absolute -left-32 -top-24 -z-10 h-96 w-96 rounded-full bg-gradient-radial from-emerald-400/15 to-transparent'
				/>
				<div
					aria-hidden
					className='pointer-events-none absolute -right-20 top-40 -z-10 h-96 w-96 rounded-full bg-gradient-radial from-sky-400/15 to-transparent'
				/>

				<div className='flex flex-col items-start gap-6'>
					<span className='inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground'>
						<span className='h-1.5 w-1.5 rounded-full bg-emerald-500' /> Personal learning hub · Arabic explanations, English code
					</span>
					<h1 className='text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl'>
						Learn web development,
						<br />
						<span className='bg-linear-to-r from-emerald-500 to-sky-500 bg-clip-text text-transparent'>one clear answer</span> at a time.
					</h1>
					<p className='max-w-xl text-lg leading-8 text-muted-foreground'>
						A growing collection of interview answers, from-scratch courses and working demos, written while learning, so the
						next person doesn&apos;t have to dig through ten tabs to understand one idea.
					</p>
					<div className='flex flex-wrap gap-3'>
						<Link
							href='/questions'
							className='inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-90'
						>
							Browse questions <ArrowRight className='h-4 w-4' />
						</Link>
						<Link
							href='/questions?qs=node-intro'
							className='inline-flex items-center gap-2 rounded-lg border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent'
						>
							Start a track
						</Link>
					</div>
					<dl className='mt-2 grid w-full max-w-lg grid-cols-3 gap-4 border-t pt-6'>
						{[
							{ label: 'Interview answers', value: questionCount },
							{ label: 'Course lessons', value: trackLessonCount + englishLessonCount },
							{ label: 'Learning tracks', value: tracks.length + 1 },
						].map((s) => (
							<div key={s.label}>
								<dt className='text-xs text-muted-foreground'>{s.label}</dt>
								<dd className='text-2xl font-bold tabular-nums'>{s.value}</dd>
							</div>
						))}
					</dl>
				</div>

				{/* Hero visual: a preview of a lesson card */}
				<div className='relative mx-auto w-full max-w-md pb-4 pr-4'>
					<div aria-hidden className='absolute inset-0 left-4 top-4 rounded-2xl border bg-muted/60' />
					<div className='relative overflow-hidden rounded-2xl border bg-card shadow-xl'>
						<div className='flex items-center justify-between border-b bg-muted/40 px-4 py-2.5'>
							<div className='flex items-center gap-2 text-xs text-muted-foreground'>
								<LogoMark className='h-5 w-5' />
								Topics › Express.js from Scratch
							</div>
							<span className='text-xs text-muted-foreground'>Lesson 6 / 13</span>
						</div>
						<div className='h-1 bg-muted'>
							<div className='h-full w-[46%] bg-primary' />
						</div>
						<div className='flex flex-col gap-4 p-5' dir='rtl'>
							<h3 className='text-right text-lg font-bold' dir='ltr'>
								Build Your First REST API
							</h3>
							<p className='text-sm leading-7 text-muted-foreground'>
								مشروع عملي: Todo API كامل نبنيه خطوة بخطوة، ثم نختبره ونضيف عليه قاعدة بيانات وتسجيل دخول.
							</p>
							<pre dir='ltr' className='overflow-hidden rounded-lg border bg-muted/40 p-3 text-left font-mono text-[12px] leading-5'>
								<code>
									<span className='text-violet-600 dark:text-violet-400'>router</span>.
									<span className='text-sky-600 dark:text-sky-400'>post</span>(
									<span className='text-emerald-600 dark:text-emerald-400'>&apos;/&apos;</span>, (req, res) =&gt; {'{'}
									{'\n'}
									{'  '}const todo = {'{'} id: nextId(), ...req.body {'}'};{'\n'}
									{'  '}todos.push(todo);{'\n'}
									{'  '}res.<span className='text-sky-600 dark:text-sky-400'>status</span>(
									<span className='text-amber-600 dark:text-amber-400'>201</span>).json(todo);{'\n'}
									{'}'});
								</code>
							</pre>
							<div className='flex items-center justify-between text-xs text-muted-foreground' dir='ltr'>
								<span>← Middleware</span>
								<span className='font-medium text-foreground'>Validation & Errors →</span>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* What's inside */}
			<section className='flex flex-col gap-8'>
				<div className='max-w-2xl'>
					<p className='text-sm font-semibold text-emerald-600 dark:text-emerald-400'>What&apos;s inside</p>
					<h2 className='mt-2 text-3xl font-bold tracking-tight'>Four ways to learn, one place</h2>
					<p className='mt-3 leading-7 text-muted-foreground'>
						Quick answers when you&apos;re preparing for an interview, full courses when you want depth, and live demos when you want
						to see it working.
					</p>
				</div>
				<div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
					{features.map(({ icon: Icon, ...f }) => (
						<Link key={f.title} href={f.href} className='group flex flex-col rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg'>
							<span className='flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground'>
								<Icon className='h-5 w-5' />
							</span>
							<h3 className='mt-5 font-semibold'>{f.title}</h3>
							<p className='mt-1 text-sm text-muted-foreground'>
								<span className='text-2xl font-bold tabular-nums text-foreground'>{f.value}</span> {f.unit}
							</p>
							<p className='mt-3 flex-1 text-sm leading-6 text-muted-foreground'>{f.text}</p>
							<span className='mt-5 inline-flex items-center gap-1 text-sm font-medium'>
								{f.cta} <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
							</span>
						</Link>
					))}
				</div>
			</section>

			{/* Learning tracks */}
			<section className='flex flex-col gap-8'>
				<div className='flex flex-wrap items-end justify-between gap-4'>
					<div className='max-w-2xl'>
						<p className='text-sm font-semibold text-sky-600 dark:text-sky-400'>Learning tracks</p>
						<h2 className='mt-2 text-3xl font-bold tracking-tight'>From zero to production</h2>
					</div>
					<Link href='/questions' className='inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground'>
						All topics <ArrowRight className='h-4 w-4' />
					</Link>
				</div>
				<div className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
					{[
						...tracks.map((t) => ({
							key: t.category.id,
							icon: t.category.icon,
							accent: t.category.accent,
							label: t.category.label,
							description: t.category.description,
							count: t.items.length,
							href: `/questions?qs=${t.items[0].param}`,
						})),
						{
							key: 'english',
							icon: Languages,
							accent: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
							label: 'English from Scratch',
							description: 'Foundations, every tense, core grammar and the vocabulary you need every day and at work.',
							count: englishLessonCount,
							href: '/english',
						},
					].map(({ icon: Icon, ...t }) => (
						<Link key={t.key} href={t.href} className='group flex flex-col rounded-2xl border bg-card p-6 transition-colors hover:bg-accent/50'>
							<div className='flex items-center justify-between'>
								<span className={cn('flex h-10 w-10 items-center justify-center rounded-lg', t.accent)}>
									<Icon className='h-5 w-5' />
								</span>
								<span className='rounded-full border px-2 py-0.5 text-xs tabular-nums text-muted-foreground'>{t.count} lessons</span>
							</div>
							<h3 className='mt-5 font-semibold'>{t.label}</h3>
							<p className='mt-2 flex-1 text-sm leading-6 text-muted-foreground'>{t.description}</p>
							<span className='mt-5 inline-flex items-center gap-1 text-sm font-medium'>
								Start <ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
							</span>
						</Link>
					))}
				</div>
			</section>

			{/* How it works + demos */}
			<section className='grid gap-6 lg:grid-cols-2'>
				<div className='rounded-2xl border bg-card p-8'>
					<p className='flex items-center gap-2 text-sm font-semibold text-violet-600 dark:text-violet-400'>
						<MousePointerClick className='h-4 w-4' /> How it works
					</p>
					<ol className='mt-6 flex flex-col gap-6'>
						{steps.map(({ icon: Icon, title, text }, i) => (
							<li key={title} className='flex gap-4'>
								<span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-background text-sm font-semibold tabular-nums'>
									{i + 1}
								</span>
								<div>
									<h3 className='flex items-center gap-2 font-semibold'>
										<Icon className='h-4 w-4 text-muted-foreground' /> {title}
									</h3>
									<p className='mt-1 text-sm leading-6 text-muted-foreground'>{text}</p>
								</div>
							</li>
						))}
					</ol>
				</div>

				<div className='rounded-2xl border bg-card p-8'>
					<p className='flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400'>
						<FlaskConical className='h-4 w-4' /> The lab
					</p>
					<h3 className='mt-2 text-xl font-bold'>See the ideas running</h3>
					<p className='mt-2 text-sm leading-6 text-muted-foreground'>
						Each demo is a real page in this app. Open it, read the code, and compare it with the matching answer.
					</p>
					<div className='mt-6 grid grid-cols-2 gap-2'>
						{demos.map((d) => (
							<Link
								key={d.name}
								href={d.href}
								className='group flex items-center justify-between rounded-lg border bg-background px-3 py-2.5 text-sm transition-colors hover:bg-accent'
							>
								{d.name}
								<ArrowRight className='h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5' />
							</Link>
						))}
					</div>
				</div>
			</section>

			{/* Built with */}
			<section className='flex flex-col items-center gap-6 text-center'>
				<p className='flex items-center gap-2 text-sm font-semibold text-muted-foreground'>
					<Code2 className='h-4 w-4' /> Built with
				</p>
				<ul className='flex max-w-3xl flex-wrap justify-center gap-2'>
					{stack.map((s) => (
						<li key={s.name} className='rounded-full border bg-card px-3 py-1.5 text-sm'>
							{s.name}
							{s.v && <span className='ml-1.5 text-xs tabular-nums text-muted-foreground'>v{s.v}</span>}
						</li>
					))}
				</ul>
			</section>

			{/* CTA */}
			<section className='relative overflow-hidden rounded-3xl bg-primary px-8 py-14 text-center text-primary-foreground md:px-16'>
				<div aria-hidden className='pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-radial from-emerald-400/30 to-transparent' />
				<div aria-hidden className='pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-gradient-radial from-sky-400/30 to-transparent' />
				<h2 className='relative text-3xl font-bold tracking-tight'>Ready when you are.</h2>
				<p className='relative mx-auto mt-3 max-w-xl leading-7 opacity-80'>
					Start with a single question, or commit to a full track. Either way, it&apos;s one small step at a time.
				</p>
				<div className='relative mt-8 flex flex-wrap justify-center gap-3'>
					<Link href='/questions' className='rounded-lg bg-primary-foreground px-5 py-2.5 text-sm font-medium text-primary transition-opacity hover:opacity-90'>
						Explore topics
					</Link>
					<Link href='/english' className='rounded-lg border border-primary-foreground/30 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-primary-foreground/10'>
						Learn English
					</Link>
				</div>
			</section>
		</div>
	);
}
