import { readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const docsRoot = join(root, 'src/content/docs');
const expectedGroups = { '0': 3, A: 8, B: 9, C: 9, D: 8, E: 10, F: 9, G: 8, H: 10, I: 6, J: 7, K: 7, L: 6 };
const failures = [];

function walk(directory) {
	return readdirSync(directory).flatMap((name) => {
		const path = join(directory, name);
		return statSync(path).isDirectory() ? walk(path) : [path];
	});
}

function frontmatter(source, field) {
	const match = source.match(/^---\s*\n([\s\S]*?)\n---/);
	if (!match) return null;
	const fieldMatch = match[1].match(new RegExp(`^${field}:\\s*(.*)$`, 'm'));
	return fieldMatch?.[1]?.trim() ?? null;
}

function jsonArray(source, field, file) {
	const value = frontmatter(source, field);
	if (value === null) {
		failures.push(`${file}: missing ${field}`);
		return [];
	}
	try {
		const parsed = JSON.parse(value);
		if (!Array.isArray(parsed) || parsed.some((item) => typeof item !== 'string')) throw new Error('expected a string array');
		return parsed;
	} catch (error) {
		failures.push(`${file}: invalid ${field} (${error.message})`);
		return [];
	}
}

function routeForDoc(file) {
	const relativePath = relative(docsRoot, file).replaceAll('\\', '/');
	let route = relativePath.replace(/\.(md|mdx)$/i, '').toLowerCase();
	if (route === 'index') route = '';
	else route = route.replace(/\/index$/, '');
	return route ? `/${route}/` : '/';
}

function normalizeHref(href) {
	const pathname = new URL(href, 'https://local.invalid').pathname;
	if (pathname.endsWith('.md') || pathname.endsWith('.pdf') || pathname.includes('.')) return pathname;
	return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

const files = walk(docsRoot).filter((file) => ['.md', '.mdx'].includes(extname(file)));
const parsedFiles = files.map((file) => ({ file, source: readFileSync(file, 'utf8') }));
const routeSet = new Set(parsedFiles.map(({ file }) => routeForDoc(file)));
for (const route of [...routeSet]) {
	if (!route.startsWith('/en/')) routeSet.add(route === '/' ? '/en/' : `/en${route}`);
}
for (const file of walk(join(root, 'public'))) {
	const publicPath = relative(join(root, 'public'), file).replaceAll('\\', '/');
	routeSet.add(`/${publicPath}`);
}

const typed = parsedFiles.filter(({ source }) => frontmatter(source, 'contentType'));
const topics = typed.filter(({ source }) => frontmatter(source, 'contentType') === 'topic');
const labs = typed.filter(({ source }) => frontmatter(source, 'contentType') === 'lab');
const catalogs = typed.filter(({ source }) => frontmatter(source, 'contentType') === 'catalog');
for (const { source } of [...topics, ...labs]) {
	const type = frontmatter(source, 'contentType');
	const field = type === 'lab' ? 'labId' : 'topicId';
	const id = frontmatter(source, field)?.replace(/^['"]|['"]$/g, '');
	if (id) routeSet.add(`/downloads/${type}/${id.replaceAll('.', '-').toLowerCase()}.md`);
}
const topicIds = new Set();
const labIds = new Set();
const catalogIds = new Set();
const groupCounts = Object.fromEntries(Object.keys(expectedGroups).map((group) => [group, 0]));

for (const { file, source } of topics) {
	const topicId = frontmatter(source, 'topicId')?.replace(/^['"]|['"]$/g, '');
	const groupCode = frontmatter(source, 'groupCode')?.replace(/^['"]|['"]$/g, '');
	if (!topicId) failures.push(`${file}: missing topicId`);
	else if (topicIds.has(topicId)) failures.push(`${file}: duplicate topicId ${topicId}`);
	else topicIds.add(topicId);
	if (!Object.hasOwn(expectedGroups, groupCode)) failures.push(`${file}: invalid groupCode ${groupCode}`);
	else groupCounts[groupCode]++;
	if (topicId && topicId.split('.')[0] !== groupCode) failures.push(`${file}: ${topicId} does not belong to group ${groupCode}`);
	if (frontmatter(source, 'status') !== 'skeleton') failures.push(`${file}: topic must remain status=skeleton`);
	if (!frontmatter(source, 'scope')?.startsWith('|')) failures.push(`${file}: planned scope is missing`);
	if (!frontmatter(source, 'outline')) failures.push(`${file}: outline is missing`);
	for (const field of ['prerequisites', 'relatedTopics']) {
		jsonArray(source, field, file);
	}
}

if (topics.length !== 100) failures.push(`expected 100 topic records; found ${topics.length}`);
for (const [group, expected] of Object.entries(expectedGroups)) {
	if (groupCounts[group] !== expected) failures.push(`group ${group}: expected ${expected} topics; found ${groupCounts[group]}`);
}

for (const { file, source } of labs) {
	const labId = frontmatter(source, 'labId')?.replace(/^['"]|['"]$/g, '');
	if (!labId) failures.push(`${file}: missing labId`);
	else if (labIds.has(labId)) failures.push(`${file}: duplicate labId ${labId}`);
	else labIds.add(labId);
	if (frontmatter(source, 'status') !== 'skeleton') failures.push(`${file}: lab must remain status=skeleton`);
	jsonArray(source, 'prerequisites', file);
	jsonArray(source, 'relatedTopics', file);
}
if (labs.length !== 10) failures.push(`expected 10 lab records; found ${labs.length}`);

for (const { file, source } of catalogs) {
	const catalogId = frontmatter(source, 'catalogId')?.replace(/^['"]|['"]$/g, '');
	if (!catalogId) failures.push(`${file}: missing catalogId`);
	else if (catalogIds.has(catalogId)) failures.push(`${file}: duplicate catalogId ${catalogId}`);
	else catalogIds.add(catalogId);
	if (frontmatter(source, 'status') !== 'skeleton') failures.push(`${file}: catalog must remain status=skeleton`);
	if (!frontmatter(source, 'catalogFields')) failures.push(`${file}: catalog field template missing`);
}
if (catalogs.length !== 5) failures.push(`expected 5 catalog pages; found ${catalogs.length}`);

for (const { file, source } of typed) {
	const referenced = [
		...(frontmatter(source, 'prerequisites') === null ? [] : jsonArray(source, 'prerequisites', file).map((id) => ({ id, kind: 'prerequisite' }))),
		...(frontmatter(source, 'relatedTopics') === null ? [] : jsonArray(source, 'relatedTopics', file).map((id) => ({ id, kind: 'related topic' }))),
	];
	for (const { id, kind } of referenced) {
		if (!topicIds.has(id)) failures.push(`${file}: ${kind} ${id} does not resolve to a topic`);
	}
}

for (const { file, source } of parsedFiles) {
	for (const match of source.matchAll(/\]\((\/[^)\s]+)\)/g)) {
		const href = normalizeHref(match[1]);
		if (!routeSet.has(href)) failures.push(`${file}: local link ${match[1]} does not resolve to a content or public route`);
	}
}

if (failures.length) {
	console.error(`Curriculum validation failed with ${failures.length} issue(s):`);
	for (const failure of failures) console.error(`- ${failure}`);
	process.exitCode = 1;
} else {
	console.log(`Curriculum validation passed: ${topics.length} topics, ${labs.length} labs, ${catalogs.length} catalog pages.`);
	console.log(`Groups: ${Object.entries(groupCounts).map(([group, count]) => `${group}=${count}`).join(', ')}`);
}
