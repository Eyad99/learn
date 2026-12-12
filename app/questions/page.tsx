import type { Metadata } from 'next';
import QuestionsLearn from '@/components/CComponents/QuestionsList/QuestionsLearn';

export const metadata: Metadata = {
	title: 'Questions & Learning Tracks',
	description: 'Interview questions and from-scratch learning tracks for Node.js, Express.js and MySQL.',
};

export default function Questions() {
	return <QuestionsLearn />;
}
