import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, test } from '@jest/globals';
import { qsList } from '@/components/CComponents/QuestionsList/questions';
import { categories } from '@/components/CComponents/QuestionsList/categories';
import { getQuestionContext, groupedQuestions, orderedQuestions } from '@/components/CComponents/QuestionsList/navigation';
import Overview from '@/components/CComponents/QuestionsList/Overview';
import QuestionsList from '@/components/CComponents/QuestionsList/page';
import { englishGroups } from '@/components/English/data';
import EnglishOverview from '@/components/English/EnglishOverview';
import { flattenGroups } from '@/components/Learn/navigation';

describe('questions data', () => {
	test('ids and params are unique', () => {
		expect(new Set(qsList.map((q) => q.id)).size).toBe(qsList.length);
		expect(new Set(qsList.map((q) => q.param)).size).toBe(qsList.length);
	});

	test('every question belongs to a known category and appears in the navigation', () => {
		const ids = new Set(categories.map((c) => c.id));
		qsList.forEach((q) => expect(ids.has(q.category)).toBe(true));
		expect(orderedQuestions).toHaveLength(qsList.length);
	});

	test('learning tracks exist', () => {
		const tracks = groupedQuestions.filter((g) => g.category.isTrack).map((g) => g.category.id);
		expect(tracks).toEqual(['nodejs', 'express', 'mysql']);
	});

	test('prev / next navigation is consistent', () => {
		const first = getQuestionContext(orderedQuestions[0].param)!;
		expect(first.prev).toBeNull();
		expect(first.next?.param).toBe(orderedQuestions[1].param);
		expect(getQuestionContext('does-not-exist')).toBeNull();
	});
});

describe('every question renders', () => {
	test.each(qsList.map((q) => [q.param, q] as const))('%s', (_param, q) => {
		const element = typeof q.description === 'string' ? <p>{q.description}</p> : React.createElement(q.description);
		expect(renderToString(element).length).toBeGreaterThan(0);
	});

	test('overview and sidebar render', () => {
		expect(renderToString(<Overview />)).toContain('Learning tracks');
		expect(renderToString(<QuestionsList />)).toContain('Node.js from Scratch');
	});
});

describe('english track', () => {
	const lessons = flattenGroups(englishGroups);

	test('ids and params are unique', () => {
		expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
		expect(new Set(lessons.map((l) => l.param)).size).toBe(lessons.length);
	});

	test.each(lessons.map((l) => [l.param, l] as const))('%s renders', (_param, lesson) => {
		const element = typeof lesson.description === 'string' ? <p>{lesson.description}</p> : React.createElement(lesson.description);
		expect(renderToString(element).length).toBeGreaterThan(0);
	});

	test('overview renders', () => {
		expect(renderToString(<EnglishOverview />)).toContain('English from Scratch');
	});
});
