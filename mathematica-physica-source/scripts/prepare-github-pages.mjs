import { readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDirectory = path.join(projectRoot, 'dist');
const basePath = '/mathematica-physica';

async function walk(directory) {
	const entries = await readdir(directory, { withFileTypes: true });
	const files = [];
	for (const entry of entries) {
		const target = path.join(directory, entry.name);
		if (entry.isDirectory()) files.push(...await walk(target));
		else if (entry.isFile()) files.push(target);
	}
	return files;
}

function withBase(value) {
	if (!value.startsWith('/') || value.startsWith('//')) return value;
	if (value === basePath || value.startsWith(`${basePath}/`) || value.startsWith(`${basePath}?`) || value.startsWith(`${basePath}#`)) return value;
	return `${basePath}${value}`;
}

function rebaseHtml(html) {
	let output = html.replace(/(\b(?:href|src|action|poster|xlink:href)=)(?:"([^"]*)"|'([^']*)')/gi, (whole, attribute, doubleValue, singleValue) => {
		const quote = doubleValue === undefined ? "'" : '"';
		const value = doubleValue ?? singleValue;
		return `${attribute}${quote}${withBase(value)}${quote}`;
	});
	output = output.replace(/<a\b[^>]*href=(?:"[^"]*\/downloads\/[^\"]*"|'[^']*\/downloads\/[^']*')[^>]*>[\s\S]*?<\/a>/gi, '');
	return output;
}

async function removeMarkdownFiles(directory) {
	for (const file of await walk(directory)) {
		if (file.toLowerCase().endsWith('.md')) await rm(file, { force: true });
	}
}

try {
	await readFile(path.join(distDirectory, 'index.html'));
} catch {
	throw new Error('Run the GitHub Pages build before preparing the public output.');
}

for (const file of await walk(distDirectory)) {
	if (!file.endsWith('.html')) continue;
	const html = rebaseHtml(await readFile(file, 'utf8'));
	await writeFile(file, html);
}

await rm(path.join(distDirectory, 'downloads'), { recursive: true, force: true });
await removeMarkdownFiles(distDirectory);
await writeFile(path.join(distDirectory, '.nojekyll'), '');

console.log(`GitHub Pages build sanitized at ${distDirectory}`);
