import { expect, test } from 'bun:test';
import { catalog } from '../src/lib/catalog';

test('CSS cubre las propiedades del índice de CSS Level 2', () => {
	// https://www.w3.org/TR/CSS2/propidx.html
	const properties = [
		'azimuth background-attachment background-color background-image background-position background-repeat background border-collapse',
		'border-color border-spacing border-style border-top border-right border-bottom border-left border-top-color',
		'border-right-color border-bottom-color border-left-color border-top-style border-right-style border-bottom-style border-left-style border-top-width',
		'border-right-width border-bottom-width border-left-width border-width border bottom caption-side clear',
		'clip color content counter-increment counter-reset cue-after cue-before cue',
		'cursor direction display elevation empty-cells float font-family font-size',
		'font-style font-variant font-weight font height left letter-spacing line-height',
		'list-style-image list-style-position list-style-type list-style margin-right margin-left margin-top margin-bottom',
		'margin max-height max-width min-height min-width orphans outline-color outline-style',
		'outline-width outline overflow padding-top padding-right padding-bottom padding-left padding',
		'page-break-after page-break-before page-break-inside pause-after pause-before pause pitch-range pitch',
		'play-during position quotes richness right speak-header speak-numeral speak-punctuation',
		'speak speech-rate stress table-layout text-align text-decoration text-indent text-transform',
		'top unicode-bidi vertical-align visibility voice-family volume white-space widows',
		'width word-spacing z-index',
	].join(' ').split(' ');
	const slugs = new Set(catalog.css.map(({ slug }) => slug));
	expect(properties.filter((property) => !slugs.has(property))).toEqual([]);
});

test('JavaScript cubre los nombres globales de ECMAScript §19', () => {
	// https://tc39.es/ecma262/#sec-global-object (2026-12-01)
	const globals = [
		'globalThis Infinity NaN undefined eval isFinite isNaN',
		'parseFloat parseInt decodeURI decodeURIComponent encodeURI encodeURIComponent AggregateError',
		'Array ArrayBuffer AsyncDisposableStack BigInt BigInt64Array BigUint64Array Boolean',
		'DataView Date DisposableStack Error EvalError FinalizationRegistry Float16Array',
		'Float32Array Float64Array Function Int8Array Int16Array Int32Array Iterator',
		'Map Number Object Promise Proxy RangeError ReferenceError',
		'RegExp Set SharedArrayBuffer String SuppressedError Symbol SyntaxError',
		'TypeError Uint8Array Uint8ClampedArray Uint16Array Uint32Array URIError WeakMap',
		'WeakRef WeakSet Atomics JSON Math Reflect',
	].join(' ').split(' ');
	const titles = new Set(catalog.js.map(({ title }) => title.replace(/\(\)$/, '')));
	expect(globals.filter((global) => !titles.has(global))).toEqual([]);
});

test('TypeScript cubre los tipos utilitarios del Handbook', () => {
	// https://www.typescriptlang.org/docs/handbook/utility-types.html
	const utilityTypes = [
		'Awaited Partial Required Readonly Record Pick Omit',
		'Exclude Extract NonNullable Parameters ConstructorParameters ReturnType InstanceType',
		'NoInfer ThisParameterType OmitThisParameter ThisType Uppercase Lowercase Capitalize',
		'Uncapitalize',
	].join(' ').split(' ');
	const sources = new Map(catalog.ts.map(({ slug, source }) => [slug, source]));
	for (const type of utilityTypes) {
		expect(sources.get(type.toLowerCase())).toMatch(/^https:\/\/www\.typescriptlang\.org\/docs\/handbook\/utility-types\.html#/);
	}
});
