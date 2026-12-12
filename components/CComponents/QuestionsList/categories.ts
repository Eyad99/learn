import {
	Atom,
	Boxes,
	Braces,
	Route,
	Database,
	Gauge,
	Globe,
	Layers,
	Palette,
	Server,
	ShieldCheck,
} from 'lucide-react';
import type { LearnCategory } from '@/components/Learn/types';

export type CategoryId =
	| 'javascript'
	| 'react'
	| 'nextjs'
	| 'browser'
	| 'css'
	| 'performance'
	| 'architecture'
	| 'devops'
	| 'nodejs'
	| 'express'
	| 'mysql';

export interface Category extends LearnCategory {
	id: CategoryId;
}

/** Display order of the groups in the sidebar and on the overview page. */
export const categories: Category[] = [
	{
		id: 'nodejs',
		label: 'Node.js from Scratch',
		description: 'From the runtime and event loop to Express, security, scaling and production.',
		icon: Server,
		accent: 'bg-green-500/15 text-green-700 dark:text-green-400',
		isTrack: true,
		badge: 'Track',
	},
	{
		id: 'express',
		label: 'Express.js from Scratch',
		description: 'How Express differs from Node, routing, middleware and building a complete, secure REST API.',
		icon: Route,
		accent: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
		isTrack: true,
		badge: 'Track',
	},
	{
		id: 'mysql',
		label: 'MySQL from Scratch',
		description: 'From your first table to joins, indexes, transactions and using MySQL from Node.',
		icon: Database,
		accent: 'bg-sky-500/15 text-sky-700 dark:text-sky-400',
		isTrack: true,
		badge: 'Track',
	},
	{
		id: 'javascript',
		label: 'JavaScript & TypeScript',
		description: 'Language fundamentals, async code, closures, promises and the event loop.',
		icon: Braces,
		accent: 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400',
	},
	{
		id: 'react',
		label: 'React',
		description: 'Components, hooks, state, rendering and advanced patterns.',
		icon: Atom,
		accent: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-400',
	},
	{
		id: 'nextjs',
		label: 'Next.js & Rendering',
		description: 'Server components, server actions, hydration, caching and SEO.',
		icon: Layers,
		accent: 'bg-neutral-500/15 text-neutral-700 dark:text-neutral-300',
	},
	{
		id: 'browser',
		label: 'Browser & Web',
		description: 'Storage, cookies, service workers, real-time and web security.',
		icon: Globe,
		accent: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-400',
	},
	{
		id: 'css',
		label: 'CSS',
		description: 'Units, methodologies and styling architecture.',
		icon: Palette,
		accent: 'bg-pink-500/15 text-pink-700 dark:text-pink-400',
	},
	{
		id: 'performance',
		label: 'Performance & Tooling',
		description: 'Lazy loading, tree shaking, bundlers and optimization tools.',
		icon: Gauge,
		accent: 'bg-orange-500/15 text-orange-700 dark:text-orange-400',
	},
	{
		id: 'architecture',
		label: 'Architecture & Patterns',
		description: 'Design patterns, SOLID, micro-frontends, GraphQL and MCP.',
		icon: Boxes,
		accent: 'bg-violet-500/15 text-violet-700 dark:text-violet-400',
	},
	{
		id: 'devops',
		label: 'Testing & DevOps',
		description: 'Testing strategies, CI/CD, Docker and git workflows.',
		icon: ShieldCheck,
		accent: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
	},
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>;
