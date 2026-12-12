import { BookA, Clock, Puzzle, Sprout } from 'lucide-react';
import type { LearnConfig, LearnGroup } from '@/components/Learn/types';
import * as F from './lessons/foundations';
import * as T from './lessons/tenses';
import * as G from './lessons/grammar';
import * as V from './lessons/vocabulary';

/**
 * English from scratch: grammar + vocabulary.
 * Lessons are ordered; ids are stable (used as React keys) and params are the URL slugs (/english?lesson=...).
 */
export const englishGroups: LearnGroup[] = [
	{
		category: {
			id: 'foundations',
			label: 'Foundations',
			description: 'Letters & sounds, parts of speech, sentence order, nouns, pronouns, to be, have/do, numbers and time.',
			icon: Sprout,
			accent: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
			isTrack: true,
		},
		items: [
			{ id: 1, title: 'Start Here: How to Learn English', param: 'start-here', description: F.StartHere },
			{ id: 2, title: 'The Alphabet & Sounds', param: 'alphabet-sounds', description: F.AlphabetSounds },
			{ id: 3, title: 'Parts of Speech', param: 'parts-of-speech', description: F.PartsOfSpeech },
			{ id: 4, title: 'Sentence Structure & Word Order', param: 'sentence-structure', description: F.SentenceStructure },
			{ id: 5, title: 'Nouns, Plurals & Articles', param: 'nouns-articles', description: F.NounsArticles },
			{ id: 6, title: 'Pronouns & Possessives', param: 'pronouns', description: F.Pronouns },
			{ id: 7, title: 'The Verb "To Be" & There is/are', param: 'verb-to-be', description: F.VerbToBe },
			{ id: 8, title: 'Have, Do & Auxiliary Verbs', param: 'have-do', description: F.HaveDo },
			{ id: 9, title: 'Numbers, Dates & Time', param: 'numbers-time', description: F.NumbersTime },
		],
	},
	{
		category: {
			id: 'tenses',
			label: 'Tenses',
			description: 'Every tense from present simple to the perfect tenses and the future, with a summary table.',
			icon: Clock,
			accent: 'bg-sky-500/15 text-sky-700 dark:text-sky-400',
			isTrack: true,
		},
		items: [
			{ id: 20, title: 'Present Simple', param: 'present-simple', description: T.PresentSimple },
			{ id: 21, title: 'Present Continuous', param: 'present-continuous', description: T.PresentContinuous },
			{ id: 22, title: 'Past Simple', param: 'past-simple', description: T.PastSimple },
			{ id: 23, title: 'Past Continuous', param: 'past-continuous', description: T.PastContinuous },
			{ id: 24, title: 'Present Perfect', param: 'present-perfect', description: T.PresentPerfect },
			{ id: 25, title: 'Past Perfect', param: 'past-perfect', description: T.PastPerfect },
			{ id: 26, title: 'Talking About the Future', param: 'future', description: T.Future },
			{ id: 27, title: 'All 12 Tenses — Summary', param: 'tenses-summary', description: T.TensesSummary },
		],
	},
	{
		category: {
			id: 'grammar',
			label: 'Grammar',
			description: 'Adjectives, prepositions, questions, modals, conditionals, passive, reported speech and more.',
			icon: Puzzle,
			accent: 'bg-violet-500/15 text-violet-700 dark:text-violet-400',
			isTrack: true,
		},
		items: [
			{ id: 40, title: 'Adjectives, Adverbs & Comparisons', param: 'adjectives-adverbs', description: G.AdjectivesAdverbs },
			{ id: 41, title: 'Prepositions of Time & Place', param: 'prepositions', description: G.Prepositions },
			{ id: 42, title: 'Questions & Negatives', param: 'questions-negatives', description: G.QuestionsNegatives },
			{ id: 43, title: 'Modal Verbs', param: 'modal-verbs', description: G.ModalVerbs },
			{ id: 44, title: 'Countable, Uncountable & Quantifiers', param: 'countable-quantifiers', description: G.CountableQuantifiers },
			{ id: 45, title: 'Conditionals', param: 'conditionals', description: G.Conditionals },
			{ id: 46, title: 'Passive Voice', param: 'passive-voice', description: G.PassiveVoice },
			{ id: 47, title: 'Reported Speech', param: 'reported-speech', description: G.ReportedSpeech },
			{ id: 48, title: 'Relative Clauses', param: 'relative-clauses', description: G.RelativeClauses },
			{ id: 49, title: 'Gerunds & Infinitives', param: 'gerunds-infinitives', description: G.GerundsInfinitives },
			{ id: 50, title: 'Linking Words & Conjunctions', param: 'linking-words', description: G.LinkingWords },
		],
	},
	{
		category: {
			id: 'vocabulary',
			label: 'Vocabulary',
			description: 'Essential words, daily life, irregular verbs, phrasal verbs, everyday phrases and English for developers.',
			icon: BookA,
			accent: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
			isTrack: true,
		},
		items: [
			{ id: 60, title: 'The Most Essential Words', param: 'essential-words', description: V.EssentialWords },
			{ id: 61, title: 'Daily Life Vocabulary', param: 'daily-life', description: V.DailyLife },
			{ id: 62, title: 'Irregular Verbs (V1–V2–V3)', param: 'irregular-verbs', description: V.IrregularVerbs },
			{ id: 63, title: 'Phrasal Verbs', param: 'phrasal-verbs', description: V.PhrasalVerbs },
			{ id: 64, title: 'Word Formation', param: 'word-formation', description: V.WordFormation },
			{ id: 65, title: 'Everyday Phrases & Conversation', param: 'everyday-phrases', description: V.EverydayPhrases },
			{ id: 66, title: 'Confusing Words & Common Mistakes', param: 'confusing-words', description: V.ConfusingWords },
			{ id: 67, title: 'English for Developers', param: 'english-for-developers', description: V.TechEnglish },
		],
	},
];

export const englishConfig: LearnConfig = {
	groups: englishGroups,
	basePath: '/english',
	paramKey: 'lesson',
	rootLabel: 'English',
	searchPlaceholder: 'Search lessons...',
};
