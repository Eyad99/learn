import type { ComponentType } from 'react';
import type { LucideIcon } from 'lucide-react';

/** One page of content: an interview question or a lesson. */
export interface LearnItem {
	id: number;
	title: string;
	/** Value used in the URL, e.g. /questions?qs=<param> */
	param: string;
	/** A component to render, or an HTML string. */
	description: ComponentType | string;
}

export interface LearnCategory {
	id: string;
	label: string;
	description: string;
	icon: LucideIcon;
	/** Tailwind classes for the small colored icon badge. */
	accent: string;
	/** Ordered lessons: items are numbered and a progress bar is shown. */
	isTrack?: boolean;
	/** Optional pill shown next to the group name in the sidebar (e.g. "Track"). */
	badge?: string;
}

export interface LearnGroup<T extends LearnItem = LearnItem> {
	category: LearnCategory;
	items: T[];
}

/** Where a learning section lives and how it is addressed. */
export interface LearnConfig {
	groups: LearnGroup[];
	/** Page path, e.g. "/questions" */
	basePath: string;
	/** Search-param name, e.g. "qs" */
	paramKey: string;
	/** Breadcrumb label for the section root, e.g. "Topics" */
	rootLabel: string;
	/** Noun used for items of non-track groups, e.g. "Question" */
	itemNoun?: string;
	searchPlaceholder?: string;
	/** Text direction of the sidebar ("rtl" for Arabic sections). Defaults to the page direction. */
	dir?: 'ltr' | 'rtl';
	/** Show the item position (01, 02… in the sidebar, "Lesson x of y" above the content). Defaults to true. */
	numbered?: boolean;
	/** Texts of the previous / next links (defaults to English). */
	labels?: { previous: string; next: string };
}
