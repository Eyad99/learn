'use client';

import LearnSidebar from '@/components/Learn/LearnSidebar';
import { questionsConfig } from './config';

/** Sidebar listing all questions and learning tracks, grouped by category. */
const QuestionsList = ({ onNavigate }: { onNavigate?: () => void }) => (
	<LearnSidebar {...questionsConfig} onNavigate={onNavigate} />
);

export default QuestionsList;
