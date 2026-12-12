// Question Components
import {
	AsyncAndSync,
	CherryPick,
	ClosuresFunction,
	Constructor,
	DomAndVirtualDom,
	ElementAndComponent,
	ForEach,
	FunctionTypes,
	GeneratorFunction,
	GraphQl,
	ImageMiddleware,
	IndexedDb,
	Jsx,
	Memo,
	Microfrontend,
	OocssAndBem,
	OptimizationTools,
	Promises,
	MeaningReact,
	ReactAndReactDom,
	RemAndEm,
	ServerComponentAndServerAction,
	SiteMap,
	Solid,
	RenderingPatterns,
	State,
	TreeShaking,
	Typescript,
	UseCallBack,
	WebSafty,
	CacheInFetchMethod,
	HooksInReact,
	RealTimeApps,
	TestWays,
	CiCd,
	Hydration,
	AsyncAndPromise,
	LazyLoading,
	ControllerAndUncontroller,
	Suspense,
	ReactLazyAndDynamic,
	DesignPatterns,
	ServiceWorkerCom,
	EventLoop,
	Docker,
	AutomationUi,
	CookieAndHttpOnlyCookie,
	Fragment,
	JavaScript,
	JsInWeb,
	JsKeywords,
	LocalStorageAndSession,
	ImperativeHandler,
} from './Answers';
import compoundPattern from './Answers/compoundPattern';
import Mcp from './Answers/mcp';
import Vaw from './Answers/vaw';
// Learning tracks
import NodeIntro from './Answers/node/intro';
import NodeModules from './Answers/node/modules';
import NodeNpm from './Answers/node/npm';
import NodeGlobals from './Answers/node/globals';
import NodeEventLoop from './Answers/node/eventLoop';
import NodeFileSystem from './Answers/node/fileSystem';
import NodeEvents from './Answers/node/events';
import NodeStreams from './Answers/node/streams';
import NodeHttp from './Answers/node/http';
import NodeExpress from './Answers/node/express';
import NodeRestApi from './Answers/node/restApi';
import NodeAsyncPatterns from './Answers/node/asyncPatterns';
import NodeAuthSecurity from './Answers/node/authSecurity';
import NodeDatabases from './Answers/node/databases';
import NodeScaling from './Answers/node/scaling';
import NodeTestingDebugging from './Answers/node/testingDebugging';
import NodeProduction from './Answers/node/production';
import NodeInterview from './Answers/node/interview';
import MysqlIntro from './Answers/mysql/intro';
import MysqlDatabasesTables from './Answers/mysql/databasesTables';
import MysqlDataTypes from './Answers/mysql/dataTypes';
import MysqlConstraints from './Answers/mysql/constraints';
import MysqlCrud from './Answers/mysql/crud';
import MysqlFiltering from './Answers/mysql/filtering';
import MysqlFunctions from './Answers/mysql/functions';
import MysqlAggregation from './Answers/mysql/aggregation';
import MysqlJoins from './Answers/mysql/joins';
import MysqlRelationships from './Answers/mysql/relationships';
import MysqlSubqueries from './Answers/mysql/subqueries';
import MysqlWindowFunctions from './Answers/mysql/windowFunctions';
import MysqlIndexes from './Answers/mysql/indexes';
import MysqlTransactions from './Answers/mysql/transactions';
import MysqlProgrammability from './Answers/mysql/programmability';
import MysqlSecurityBackup from './Answers/mysql/securityBackup';
import MysqlWithNode from './Answers/mysql/withNode';
import MysqlInterview from './Answers/mysql/interview';
import ExpressIntro from './Answers/express/intro';
import ExpressSetup from './Answers/express/setup';
import ExpressRouting from './Answers/express/routing';
import ExpressRequestResponse from './Answers/express/requestResponse';
import ExpressMiddleware from './Answers/express/middleware';
import ExpressBuildApi from './Answers/express/buildApi';
import ExpressValidationErrors from './Answers/express/validationErrors';
import ExpressDatabase from './Answers/express/database';
import ExpressAuth from './Answers/express/auth';
import ExpressFilesViews from './Answers/express/filesViews';
import ExpressSecurity from './Answers/express/security';
import ExpressTestingDeploy from './Answers/express/testingDeploy';
import ExpressInterview from './Answers/express/interview';
import type { CategoryId } from './categories';
import type { LearnItem } from '@/components/Learn/types';

export interface Question extends LearnItem {
	category: CategoryId;
}

export const qsList: Question[] = [
	{
		id: 1,
		title: 'Async vs Sync',
		param: 'async-sync',
		description: AsyncAndSync,
		category: 'javascript',
	},
	{
		id: 2,
		title: 'Async/Await And Promise',
		param: 'asyncawite-and-promise',
		description: AsyncAndPromise,
		category: 'javascript',
	},
	{
		id: 3,
		title: 'Automation ui',
		param: 'automation-ui',
		description: AutomationUi,
		category: 'devops',
	},
	{
		id: 4,
		title: 'Cache in fetch method',
		param: 'cache-in-fetch-method',
		description: CacheInFetchMethod,
		category: 'nextjs',
	},
	{
		id: 5,
		title: 'Cherry-Pick',
		param: 'cherry-pick',
		description: CherryPick,
		category: 'devops',
	},
	{
		id: 6,
		title: 'CI & CD',
		param: 'ci-and-cd',
		description: CiCd,
		category: 'devops',
	},
	{
		id: 7,
		title: 'Can you explain what closures are in JavaScript and why they are useful?',
		param: 'closures-function',
		description: ClosuresFunction,
		category: 'javascript',
	},
	{
		id: 8,
		title: 'Constructor',
		param: 'constructor',
		description: Constructor,
		category: 'javascript',
	},
	{
		id: 9,
		title: 'Controller And Uncontroller',
		param: 'controller-and-uncontroller',
		description: ControllerAndUncontroller,
		category: 'react',
	},
	{
		id: 10,
		title: 'Cookie and httpOnlyCookie',
		param: 'cookie-and-httponlycookie',
		description: CookieAndHttpOnlyCookie,
		category: 'browser',
	},
	{
		id: 11,
		title: 'cypress | Jest',
		param: 'cypress-jest',
		description: TestWays,
		category: 'devops',
	},
	{
		id: 12,
		title: 'Design Patterns',
		param: 'design-patterns',
		description: DesignPatterns,
		category: 'architecture',
	},
	{
		id: 13,
		title: 'Docker and Containerization',
		param: 'docker',
		description: Docker,
		category: 'devops',
	},
	{
		id: 14,
		title: 'Dom && Virtual Dom',
		param: 'dom-and-virtuadom',
		description: DomAndVirtualDom,
		category: 'react',
	},
	{
		id: 15,
		title: 'Element And Component',
		param: 'element-and-component',
		description: ElementAndComponent,
		category: 'react',
	},
	{
		id: 16,
		title: 'Event Loop',
		param: 'event-loop',
		description: EventLoop,
		category: 'javascript',
	},
	{
		id: 17,
		title: 'How do you use the `forEach()` method in JavaScript, and how does it differ from a standard `for` loop?',
		param: 'forloop',
		description: ForEach,
		category: 'javascript',
	},
	{
		id: 18,
		title: 'Fragment',
		param: 'fragment',
		description: Fragment,
		category: 'react',
	},
	{
		id: 19,
		title: 'Function types',
		param: 'function-types',
		description: FunctionTypes,
		category: 'javascript',
	},
	{
		id: 20,
		title: 'What is a JavaScript generator function?',
		param: 'generator-function',
		description: GeneratorFunction,
		category: 'javascript',
	},
	{
		id: 21,
		title: 'GraphQl',
		param: 'graphql',
		description: GraphQl,
		category: 'architecture',
	},
	{
		id: 22,
		title: 'How does JavaScript handle asynchronous operations?',
		param: 'handle-asynchronous-operations',
		description: 'callbacks, promises, and async/await',
		category: 'javascript',
	},
	{
		id: 23,
		title: 'Can you explain the concept of hoisting in JavaScript?',
		param: 'hoisting',
		description:
			'Hoisting allows variables and function declarations to be processed before the actual code runs, but the way in which they are hoisted (fully or partially) depends on the type of declaration (var, let, const, or function).',
		category: 'javascript',
	},
	{
		id: 24,
		title: 'Hydration',
		param: 'hydration',
		description: Hydration,
		category: 'nextjs',
	},
	{
		id: 26,
		title: 'Differentiate between imperative and declarative programming. And what kind is used in React?',
		param: 'imperative-and-declarative',
		description:
			'في البرمجة الحتمية ، يتعين علينا تحديد كل خطوة لبناء أي شيء ، مثل واجهة المستخدم. بينما في البرمجة التقريرية ، نحتاج فقط إلى وصف المنتج النهائي ، وسيقوم البرنامج بإنشائه لنا. يستغرق جهدا ووقتا أقل نسبيا.',
		category: 'react',
	},
	{
		id: 27,
		title: 'IndexedDB',
		param: 'indexeddb',
		description: IndexedDb,
		category: 'browser',
	},
	{
		id: 28,
		title: 'What js',
		param: 'js',
		description: JavaScript,
		category: 'javascript',
	},
	{
		id: 29,
		title: 'Why using js in web',
		param: 'js-in-web',
		description: JsInWeb,
		category: 'javascript',
	},
	{
		id: 30,
		title: 'JSX',
		param: 'jsx',
		description: Jsx,
		category: 'react',
	},
	{
		id: 31,
		title: 'Key words in js',
		param: 'key-words',
		description: JsKeywords,
		category: 'javascript',
	},
	{
		id: 32,
		title: 'Lazy Loading',
		param: 'lazy-loading',
		description: LazyLoading,
		category: 'performance',
	},
	{
		id: 33,
		title: 'Local storage and session',
		param: 'localstorage-and-session',
		description: LocalStorageAndSession,
		category: 'browser',
	},
	{
		id: 34,
		title: 'Memo & UseMemo',
		param: 'memo-usememo',
		description: Memo,
		category: 'react',
	},
	{
		id: 35,
		title: 'Microfrontend',
		param: 'microfrontend',
		description: Microfrontend,
		category: 'architecture',
	},
	{
		id: 36,
		title: 'New Hooks In React',
		param: 'new-hooks-in-react',
		description: HooksInReact,
		category: 'react',
	},
	{
		id: 37,
		title: 'Explain null and undefined in javascript',
		param: 'null-and-undefined',
		description:
			'undefined means a variable has been declared but has not yet been assigned a value, whereas null is an assignment value, meaning that a variable has been declared and given the value of null',
		category: 'javascript',
	},
	{
		id: 38,
		title: 'oocss vs bem',
		param: 'oocss-and-bem',
		description: OocssAndBem,
		category: 'css',
	},
	{
		id: 39,
		title: 'Optimization Tools',
		param: 'optimization-tools',
		description: OptimizationTools,
		category: 'performance',
	},
	{
		id: 40,
		title: 'What are JavaScript promises, and why are they important?',
		param: 'promises',
		description: Promises,
		category: 'javascript',
	},
	{
		id: 41,
		title: 'What is the meaning React?',
		param: 'react',
		description: MeaningReact,
		category: 'react',
	},
	{
		id: 42,
		title: 'React vs ReactDOM',
		param: 'react-dom',
		description: ReactAndReactDom,
		category: 'react',
	},
	{
		id: 43,
		title: 'React Lazy And Dynamic',
		param: 'react-lazy-and-dynamic',
		description: ReactLazyAndDynamic,
		category: 'react',
	},
	{
		id: 44,
		title: 'Web socket & Pusher',
		param: 'web-socket-and-pusher',
		description: RealTimeApps,
		category: 'browser',
	},
	{
		id: 45,
		title: 'rem and em',
		param: 'rem-and-em',
		description: RemAndEm,
		category: 'css',
	},
	{
		id: 46,
		title: 'Rendering Patterns',
		param: 'rendering-patterns',
		description: RenderingPatterns,
		category: 'nextjs',
	},
	{
		id: 47,
		title: 'Server Component And Server Action',
		param: 'servercomponent-and-serveraction',
		description: ServerComponentAndServerAction,
		category: 'nextjs',
	},
	{
		id: 48,
		title: 'Service Worker',
		param: 'service-worker',
		description: ServiceWorkerCom,
		category: 'browser',
	},
	{
		id: 49,
		title: 'Sitemap',
		param: 'sitemap',
		description: SiteMap,
		category: 'nextjs',
	},
	{
		id: 50,
		title: 'Solid',
		param: 'solid',
		description: Solid,
		category: 'architecture',
	},
	{
		id: 51,
		title: 'What the Mean state',
		param: 'state',
		description: State,
		category: 'react',
	},
	{
		id: 52,
		title: 'Suspense',
		param: 'suspense',
		description: Suspense,
		category: 'react',
	},
	{
		id: 53,
		title: 'Tree Shaking',
		param: 'tree-shaking',
		description: TreeShaking,
		category: 'performance',
	},
	{
		id: 54,
		title: 'Typescript',
		param: 'typescript',
		description: Typescript,
		category: 'javascript',
	},
	{
		id: 55,
		title: 'useCallBack',
		param: 'usecallback',
		description: UseCallBack,
		category: 'react',
	},
	{
		id: 56,
		title: 'Web Safety',
		param: 'web-safty',
		description: WebSafty,
		category: 'browser',
	},
	{
		id: 57,
		title: 'Imperative Handler',
		param: 'imperative-handler',
		description: ImperativeHandler,
		category: 'react',
	},
	{
		id: 58,
		title: 'Model Context Protocol (MCP)',
		param: 'mcp',
		description: Mcp,
		category: 'architecture',
	},
	{
		id: 59,
		title: 'Vite And Webpack',
		param: 'vaw',
		description: Vaw,
		category: 'performance',
	},
	{
		id: 60,
		title: 'Compound Pattern',
		param: 'compound-pattern',
		description: compoundPattern,
		category: 'react',
	},
	// ───────── Node.js from scratch (learning track) ─────────
	{
		id: 101,
		title: 'Node.js — What & Why',
		param: 'node-intro',
		description: NodeIntro,
		category: 'nodejs',
	},
	{
		id: 102,
		title: 'Modules: CommonJS & ES Modules',
		param: 'node-modules',
		description: NodeModules,
		category: 'nodejs',
	},
	{
		id: 103,
		title: 'npm & package.json',
		param: 'node-npm',
		description: NodeNpm,
		category: 'nodejs',
	},
	{
		id: 104,
		title: 'Globals, process, Buffer, os & path',
		param: 'node-globals',
		description: NodeGlobals,
		category: 'nodejs',
	},
	{
		id: 105,
		title: 'Node.js Event Loop & libuv',
		param: 'node-event-loop',
		description: NodeEventLoop,
		category: 'nodejs',
	},
	{
		id: 106,
		title: 'File System (fs)',
		param: 'node-fs',
		description: NodeFileSystem,
		category: 'nodejs',
	},
	{
		id: 107,
		title: 'Events & EventEmitter',
		param: 'node-events',
		description: NodeEvents,
		category: 'nodejs',
	},
	{
		id: 108,
		title: 'Streams & Backpressure',
		param: 'node-streams',
		description: NodeStreams,
		category: 'nodejs',
	},
	{
		id: 109,
		title: 'HTTP Server from Scratch',
		param: 'node-http',
		description: NodeHttp,
		category: 'nodejs',
	},
	{
		id: 110,
		title: 'Express.js: Routing & Middleware',
		param: 'node-express',
		description: NodeExpress,
		category: 'nodejs',
	},
	{
		id: 111,
		title: 'Building a REST API',
		param: 'node-rest-api',
		description: NodeRestApi,
		category: 'nodejs',
	},
	{
		id: 112,
		title: 'Async Patterns & Error Handling',
		param: 'node-async',
		description: NodeAsyncPatterns,
		category: 'nodejs',
	},
	{
		id: 113,
		title: 'Authentication & Security',
		param: 'node-auth-security',
		description: NodeAuthSecurity,
		category: 'nodejs',
	},
	{
		id: 114,
		title: 'Working with Databases',
		param: 'node-databases',
		description: NodeDatabases,
		category: 'nodejs',
	},
	{
		id: 115,
		title: 'Child Processes, Workers & Cluster',
		param: 'node-scaling',
		description: NodeScaling,
		category: 'nodejs',
	},
	{
		id: 116,
		title: 'Testing & Debugging',
		param: 'node-testing',
		description: NodeTestingDebugging,
		category: 'nodejs',
	},
	{
		id: 117,
		title: 'Production & Deployment',
		param: 'node-production',
		description: NodeProduction,
		category: 'nodejs',
	},
	{
		id: 118,
		title: 'Node.js Interview Questions',
		param: 'node-interview',
		description: NodeInterview,
		category: 'nodejs',
	},
	{
		id: 25,
		title: 'Image Middleware',
		param: 'image-middleware',
		description: ImageMiddleware,
		category: 'nodejs',
	},
	// ───────── Express.js from scratch (learning track) ─────────
	{
		id: 301,
		title: 'Express vs Node.js: What & Why',
		param: 'express-intro',
		description: ExpressIntro,
		category: 'express',
	},
	{
		id: 302,
		title: 'Setup & First Server',
		param: 'express-setup',
		description: ExpressSetup,
		category: 'express',
	},
	{
		id: 303,
		title: 'Routing in Depth',
		param: 'express-routing',
		description: ExpressRouting,
		category: 'express',
	},
	{
		id: 304,
		title: 'Request & Response Objects',
		param: 'express-req-res',
		description: ExpressRequestResponse,
		category: 'express',
	},
	{
		id: 305,
		title: 'Middleware',
		param: 'express-middleware',
		description: ExpressMiddleware,
		category: 'express',
	},
	{
		id: 306,
		title: 'Build a REST API Step by Step',
		param: 'express-build-api',
		description: ExpressBuildApi,
		category: 'express',
	},
	{
		id: 307,
		title: 'Validation & Error Handling',
		param: 'express-validation-errors',
		description: ExpressValidationErrors,
		category: 'express',
	},
	{
		id: 308,
		title: 'Database & MVC Structure',
		param: 'express-database',
		description: ExpressDatabase,
		category: 'express',
	},
	{
		id: 309,
		title: 'Authentication with JWT',
		param: 'express-auth',
		description: ExpressAuth,
		category: 'express',
	},
	{
		id: 310,
		title: 'Static Files, Uploads, CORS & Templates',
		param: 'express-files-views',
		description: ExpressFilesViews,
		category: 'express',
	},
	{
		id: 311,
		title: 'Security & Performance',
		param: 'express-security',
		description: ExpressSecurity,
		category: 'express',
	},
	{
		id: 312,
		title: 'Testing, Docs & Deployment',
		param: 'express-testing-deploy',
		description: ExpressTestingDeploy,
		category: 'express',
	},
	{
		id: 313,
		title: 'Express 5 & Interview Questions',
		param: 'express-interview',
		description: ExpressInterview,
		category: 'express',
	},
	// ───────── MySQL from scratch (learning track) ─────────
	{
		id: 201,
		title: 'Databases, SQL & MySQL Basics',
		param: 'mysql-intro',
		description: MysqlIntro,
		category: 'mysql',
	},
	{
		id: 202,
		title: 'Creating Databases & Tables (DDL)',
		param: 'mysql-ddl',
		description: MysqlDatabasesTables,
		category: 'mysql',
	},
	{
		id: 203,
		title: 'Data Types',
		param: 'mysql-data-types',
		description: MysqlDataTypes,
		category: 'mysql',
	},
	{
		id: 204,
		title: 'Constraints & Keys',
		param: 'mysql-constraints',
		description: MysqlConstraints,
		category: 'mysql',
	},
	{
		id: 205,
		title: 'CRUD: INSERT, SELECT, UPDATE, DELETE',
		param: 'mysql-crud',
		description: MysqlCrud,
		category: 'mysql',
	},
	{
		id: 206,
		title: 'Filtering & Sorting',
		param: 'mysql-filtering',
		description: MysqlFiltering,
		category: 'mysql',
	},
	{
		id: 207,
		title: 'Built-in Functions & CASE',
		param: 'mysql-functions',
		description: MysqlFunctions,
		category: 'mysql',
	},
	{
		id: 208,
		title: 'Aggregation: GROUP BY & HAVING',
		param: 'mysql-aggregation',
		description: MysqlAggregation,
		category: 'mysql',
	},
	{
		id: 209,
		title: 'JOINs',
		param: 'mysql-joins',
		description: MysqlJoins,
		category: 'mysql',
	},
	{
		id: 210,
		title: 'Relationships & Normalization',
		param: 'mysql-relationships',
		description: MysqlRelationships,
		category: 'mysql',
	},
	{
		id: 211,
		title: 'Subqueries, CTEs & UNION',
		param: 'mysql-subqueries',
		description: MysqlSubqueries,
		category: 'mysql',
	},
	{
		id: 212,
		title: 'Window Functions',
		param: 'mysql-window-functions',
		description: MysqlWindowFunctions,
		category: 'mysql',
	},
	{
		id: 213,
		title: 'Indexes & Performance',
		param: 'mysql-indexes',
		description: MysqlIndexes,
		category: 'mysql',
	},
	{
		id: 214,
		title: 'Transactions, ACID & Locking',
		param: 'mysql-transactions',
		description: MysqlTransactions,
		category: 'mysql',
	},
	{
		id: 215,
		title: 'Views, Procedures, Triggers & Events',
		param: 'mysql-programmability',
		description: MysqlProgrammability,
		category: 'mysql',
	},
	{
		id: 216,
		title: 'Users, Security & Backups',
		param: 'mysql-security-backup',
		description: MysqlSecurityBackup,
		category: 'mysql',
	},
	{
		id: 217,
		title: 'MySQL with Node.js (mysql2)',
		param: 'mysql-with-node',
		description: MysqlWithNode,
		category: 'mysql',
	},
	{
		id: 218,
		title: 'MySQL Interview Questions',
		param: 'mysql-interview',
		description: MysqlInterview,
		category: 'mysql',
	},
];
