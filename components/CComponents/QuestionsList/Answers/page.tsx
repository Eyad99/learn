'use client';

import LearnContent from '@/components/Learn/LearnContent';
import Overview from '../Overview';
import { questionsConfig } from '../config';

/** Shows the selected question (?qs=...) or the overview when nothing is selected. */
const QuestionsAnswers = () => <LearnContent {...questionsConfig} overview={<Overview />} />;

export default QuestionsAnswers;
