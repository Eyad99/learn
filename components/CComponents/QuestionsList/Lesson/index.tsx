import React from 'react';
import { AlertTriangle, Info, Lightbulb } from 'lucide-react';
import CodeMirrorEditor, { type CodeLanguage } from '@/components/RComponents/CodeMirrorEditor';
import { cn } from '@/lib/utils';

/**
 * Small building blocks used by the "from scratch" learning tracks (Node.js, MySQL ...).
 * They keep every lesson visually consistent with the rest of the questions:
 * Arabic explanation (RTL) + English code (LTR).
 */

export function Lesson({
	title,
	subtitle,
	children,
}: {
	title: string;
	subtitle?: React.ReactNode;
	children: React.ReactNode;
}) {
	return (
		<article className='flex flex-col gap-8 text-rtl'>
			<header className='flex flex-col gap-2 border-b pb-6'>
				<h4 className='text-3xl font-bold leading-tight text-ltr text-right'>{title}</h4>
				{subtitle && <p className='text-lg leading-8 text-muted-foreground'>{subtitle}</p>}
			</header>
			{children}
		</article>
	);
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<section className='flex flex-col gap-3'>
			<h5 className='text-xl font-bold'>{title}</h5>
			{children}
		</section>
	);
}

export function P({ children, className }: { children: React.ReactNode; className?: string }) {
	return <p className={cn('leading-8 text-muted-foreground', className)}>{children}</p>;
}

/** Inline code / term, always rendered left-to-right. */
export function C({ children }: { children: React.ReactNode }) {
	return (
		<code dir='ltr' className='mx-0.5 rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground'>
			{children}
		</code>
	);
}

export function List({ items, ordered = false }: { items: React.ReactNode[]; ordered?: boolean }) {
	const Tag = ordered ? 'ol' : 'ul';
	return (
		<Tag className={cn('flex flex-col gap-2 pr-5 leading-8 text-muted-foreground', ordered ? 'list-decimal' : 'list-disc')}>
			{items.map((item, i) => (
				<li key={i}>{item}</li>
			))}
		</Tag>
	);
}

export function Code({ children, lang = 'js', title }: { children: string; lang?: CodeLanguage; title?: string }) {
	return <CodeMirrorEditor value={children.replace(/^\n/, '').replace(/\s+$/, '')} language={lang} title={title} />;
}

const NOTE_STYLES = {
	tip: { icon: Lightbulb, label: 'نصيحة', className: 'border-emerald-500/40 bg-emerald-500/5 [&_svg]:text-emerald-600' },
	info: { icon: Info, label: 'معلومة', className: 'border-sky-500/40 bg-sky-500/5 [&_svg]:text-sky-600' },
	warn: { icon: AlertTriangle, label: 'انتبه', className: 'border-amber-500/40 bg-amber-500/5 [&_svg]:text-amber-600' },
} as const;

export function Note({ type = 'info', children }: { type?: keyof typeof NOTE_STYLES; children: React.ReactNode }) {
	const { icon: Icon, label, className } = NOTE_STYLES[type];
	return (
		<div className={cn('flex gap-3 rounded-lg border-r-4 border p-4', className)}>
			<Icon className='mt-1 h-5 w-5 shrink-0' />
			<div className='leading-8'>
				<span className='font-bold'>{label}: </span>
				<span className='text-muted-foreground'>{children}</span>
			</div>
		</div>
	);
}

export function Table({ head, rows }: { head: React.ReactNode[]; rows: React.ReactNode[][] }) {
	return (
		<div className='overflow-x-auto rounded-lg border'>
			<table className='w-full border-collapse text-sm [&_td]:border-0 [&_th]:border-0'>
				<thead className='bg-muted/60'>
					<tr>
						{head.map((h, i) => (
							<th key={i} className='px-4 py-2.5 text-right font-semibold'>
								{h}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, i) => (
						<tr key={i} className='border-t'>
							{row.map((cell, j) => (
								<td key={j} className='px-4 py-2.5 align-top leading-7 text-muted-foreground'>
									{cell}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

/** Interview-style Q&A list used at the end of each track. */
export function QA({ items }: { items: { q: React.ReactNode; a: React.ReactNode }[] }) {
	return (
		<div className='flex flex-col divide-y rounded-lg border'>
			{items.map((item, i) => (
				<details key={i} className='group p-4 [&_summary::-webkit-details-marker]:hidden'>
					<summary className='flex cursor-pointer list-none items-start gap-3 font-semibold'>
						<span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground'>
							{i + 1}
						</span>
						<span className='flex-1'>{item.q}</span>
						<span className='text-muted-foreground transition-transform group-open:rotate-45'>+</span>
					</summary>
					<div className='mt-3 pr-9 leading-8 text-muted-foreground'>{item.a}</div>
				</details>
			))}
		</div>
	);
}

/* ───────────── Language-learning helpers (English track) ───────────── */

/** Inline English word or phrase inside Arabic text. */
export function E({ children }: { children: React.ReactNode }) {
	return (
		<bdi dir='ltr' className='mx-0.5 font-semibold text-foreground'>
			{children}
		</bdi>
	);
}

/** Example sentences: English (LTR) with an optional Arabic translation. */
export function Examples({ items }: { items: { en: React.ReactNode; ar?: React.ReactNode; wrong?: boolean }[] }) {
	return (
		<ul className='flex flex-col divide-y rounded-lg border bg-muted/20'>
			{items.map((item, i) => (
				<li key={i} className='flex flex-col gap-0.5 px-4 py-2.5'>
					<span dir='ltr' className={cn('text-left font-medium', item.wrong ? 'text-red-600 line-through decoration-1 dark:text-red-400' : 'text-foreground')}>
						{item.wrong ? '✗ ' : ''}
						{item.en}
					</span>
					{item.ar && <span className='text-sm text-muted-foreground'>{item.ar}</span>}
				</li>
			))}
		</ul>
	);
}

/** Vocabulary cards: English word, Arabic meaning and optional pronunciation hint. */
export function WordGrid({ words }: { words: [en: string, ar: string, hint?: string][] }) {
	return (
		<div className='grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4'>
			{words.map(([en, ar, hint]) => (
				<div key={en} className='rounded-lg border bg-card px-3 py-2'>
					<div dir='ltr' className='text-left font-semibold text-foreground'>
						{en}
					</div>
					<div className='text-sm text-muted-foreground'>{ar}</div>
					{hint && (
						<div dir='ltr' className='text-left font-mono text-[11px] text-muted-foreground/80'>
							{hint}
						</div>
					)}
				</div>
			))}
		</div>
	);
}
