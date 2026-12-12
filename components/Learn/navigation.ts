import type { LearnConfig, LearnGroup } from './types';

export const buildHref = (config: Pick<LearnConfig, 'basePath' | 'paramKey'>, param: string) =>
	`${config.basePath}?${config.paramKey}=${param}`;

export const flattenGroups = (groups: LearnGroup[]) => groups.flatMap((g) => g.items);

/** Position of an item inside its group plus its previous / next neighbours (in sidebar order). */
export function getItemContext(groups: LearnGroup[], param: string | null) {
	const ordered = flattenGroups(groups);
	const index = ordered.findIndex((q) => q.param === param);
	if (index === -1) return null;

	const item = ordered[index];
	const group = groups.find((g) => g.items.includes(item))!;

	return {
		item,
		group,
		positionInGroup: group.items.indexOf(item) + 1,
		prev: ordered[index - 1] ?? null,
		next: ordered[index + 1] ?? null,
	};
}
