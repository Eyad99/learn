import type { LearnConfig } from '@/components/Learn/types';
import { groupedQuestions } from './navigation';

export const questionsConfig: LearnConfig = {
	groups: groupedQuestions,
	basePath: '/questions',
	paramKey: 'qs',
	rootLabel: 'Topics',
	itemNoun: 'Question',
	searchPlaceholder: 'Search topics...',
};
