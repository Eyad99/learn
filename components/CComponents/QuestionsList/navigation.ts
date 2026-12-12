import { getItemContext } from '@/components/Learn/navigation';
import { categories, type Category } from './categories';
import { qsList, type Question } from './questions';

export interface QuestionGroup {
	category: Category;
	items: Question[];
}

/** Questions grouped by category, in the display order defined in `categories.ts`. */
export const groupedQuestions: QuestionGroup[] = categories
	.map((category) => ({ category, items: qsList.filter((q) => q.category === category.id) }))
	.filter((group) => group.items.length > 0);

/** Flat list in sidebar order: used for previous / next navigation. */
export const orderedQuestions: Question[] = groupedQuestions.flatMap((group) => group.items);

export const questionHref = (param: string) => `/questions?qs=${param}`;

/** Current question, its group and its previous / next neighbours. */
export const getQuestionContext = (param: string | null) => getItemContext(groupedQuestions, param);
