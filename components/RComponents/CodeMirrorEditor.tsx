'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import CodeMirror, { type Extension } from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { sql, MySQL } from '@codemirror/lang-sql';
import { createTheme } from '@uiw/codemirror-themes';
import { tags as t } from '@lezer/highlight';
import { useTheme } from 'next-themes';
import { Check, Copy } from 'lucide-react';

export type CodeLanguage = 'js' | 'ts' | 'jsx' | 'sql' | 'json' | 'bash' | 'text';

const lightTheme = createTheme({
	theme: 'light',
	settings: {
		background: '#ffffff',
		backgroundImage: '',
		foreground: '#4D4D4C',
		caret: '#AEAFAD',
		selection: '#D6D6D6',
		selectionMatch: '#D6D6D6',
		gutterBackground: '#FFFFFF',
		gutterForeground: '#9a9a9a',
		gutterBorder: 'transparent',
		gutterActiveForeground: '',
		lineHighlight: '#F5F5F5',
	},
	styles: [
		{ tag: t.comment, color: '#787b80', fontStyle: 'italic' },
		{ tag: t.definition(t.typeName), color: '#194a7b' },
		{ tag: t.typeName, color: '#194a7b' },
		{ tag: t.tagName, color: '#008a02' },
		{ tag: t.variableName, color: '#1a00db' },
		{ tag: t.keyword, color: '#a626a4' },
		{ tag: t.string, color: '#50a14f' },
		{ tag: t.number, color: '#c18401' },
	],
});

const darkTheme = createTheme({
	theme: 'dark',
	settings: {
		background: '#0f0f10',
		backgroundImage: '',
		foreground: '#d4d4d4',
		caret: '#e5e5e5',
		selection: '#264f78',
		selectionMatch: '#264f78',
		gutterBackground: '#0f0f10',
		gutterForeground: '#5c5c5c',
		gutterBorder: 'transparent',
		gutterActiveForeground: '',
		lineHighlight: '#1a1a1c',
	},
	styles: [
		{ tag: t.comment, color: '#7f848e', fontStyle: 'italic' },
		{ tag: t.definition(t.typeName), color: '#4ec9b0' },
		{ tag: t.typeName, color: '#4ec9b0' },
		{ tag: t.tagName, color: '#7ee787' },
		{ tag: t.variableName, color: '#9cdcfe' },
		{ tag: t.keyword, color: '#c586c0' },
		{ tag: t.string, color: '#ce9178' },
		{ tag: t.number, color: '#b5cea8' },
	],
});

const LANGUAGE_LABEL: Record<CodeLanguage, string> = {
	js: 'JavaScript',
	ts: 'TypeScript',
	jsx: 'JSX / TSX',
	sql: 'SQL',
	json: 'JSON',
	bash: 'Terminal',
	text: 'Text',
};

function getExtensions(language: CodeLanguage): Extension[] {
	switch (language) {
		case 'sql':
			return [sql({ dialect: MySQL, upperCaseKeywords: true })];
		case 'json':
			return [javascript()];
		case 'bash':
		case 'text':
			return [];
		default:
			return [javascript({ jsx: true, typescript: true })];
	}
}

interface CodeMirrorEditorProps {
	value: string;
	/** Syntax highlighting. Defaults to JavaScript/TypeScript (JSX enabled). */
	language?: CodeLanguage;
	/** Optional file name / caption shown in the header bar. */
	title?: string;
}

const CodeMirrorEditor = ({ value, language = 'js', title }: CodeMirrorEditorProps) => {
	const { resolvedTheme } = useTheme();
	// false during SSR / hydration, true on the client: avoids a theme mismatch on first paint
	const mounted = useSyncExternalStore(
		() => () => {},
		() => true,
		() => false,
	);
	const [copied, setCopied] = useState(false);
	const extensions = useMemo(() => getExtensions(language), [language]);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(value.trim());
			setCopied(true);
			setTimeout(() => setCopied(false), 1500);
		} catch (err) {
			console.error('فشل النسخ: ', err);
		}
	};

	const isDark = mounted && resolvedTheme === 'dark';

	return (
		<div className='my-2 overflow-hidden rounded-lg border bg-card text-left' dir='ltr'>
			<div className='flex items-center justify-between border-b bg-muted/50 px-3 py-1.5'>
				<div className='flex items-center gap-2 text-xs text-muted-foreground'>
					<span className='flex gap-1' aria-hidden>
						<span className='h-2.5 w-2.5 rounded-full bg-red-400/80' />
						<span className='h-2.5 w-2.5 rounded-full bg-yellow-400/80' />
						<span className='h-2.5 w-2.5 rounded-full bg-green-400/80' />
					</span>
					<span className='font-medium'>{title ?? LANGUAGE_LABEL[language]}</span>
				</div>
				<button
					type='button'
					onClick={handleCopy}
					className='flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-background hover:text-foreground'
					aria-label='Copy code'
				>
					{copied ? <Check className='h-3.5 w-3.5 text-green-500' /> : <Copy className='h-3.5 w-3.5' />}
					{copied ? 'Copied' : 'Copy'}
				</button>
			</div>
			<CodeMirror
				value={value}
				height='auto'
				theme={isDark ? darkTheme : lightTheme}
				extensions={extensions}
				style={{ direction: 'ltr', textAlign: 'left', fontSize: 13 }}
				editable={false}
				basicSetup={{ foldGutter: false, highlightActiveLine: false, highlightActiveLineGutter: false }}
			/>
		</div>
	);
};

export default CodeMirrorEditor;
