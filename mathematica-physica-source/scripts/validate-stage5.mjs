import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const failures = [];
const sourceRecords = [];
function walk(directory) {
	for (const entry of readdirSync(directory, { withFileTypes: true })) {
		const path = join(directory, entry.name);
		if (entry.isDirectory()) walk(path);
		else if (path.endsWith('.md')) {
			const source = readFileSync(path, 'utf8');
			const kind = source.match(/^contentType:\s*(topic|lab)\s*$/m)?.[1];
			if (!kind) continue;
			const field = kind === 'topic' ? 'topicId' : 'labId';
			const idLine = source.split('\n').find((line) => line.startsWith(`${field}:`));
			const recordId = idLine?.slice(idLine.indexOf(':') + 1).trim().replace(/^['"]|['"]$/g, '');
			const placeholder = source.match(/<div\s+data-reading-tools\s+data-record-id="([^"]+)"\s+data-record-type="(topic|lab)"><\/div>/g) ?? [];
			if (!recordId) failures.push(`${path}: missing ${field}`);
			if (placeholder.length !== 1) failures.push(`${path}: expected exactly one reading-tools placeholder, found ${placeholder.length}`);
			else if (!placeholder[0].includes(`data-record-id="${recordId}"`) || !placeholder[0].includes(`data-record-type="${kind}"`)) failures.push(`${path}: reading-tools placeholder does not match the stable content ID`);
			sourceRecords.push({ kind, recordId, path });
		}
	}
}

walk('src/content/docs/library');
walk('src/content/docs/labs');
const topicCount = sourceRecords.filter((record) => record.kind === 'topic').length;
const labCount = sourceRecords.filter((record) => record.kind === 'lab').length;
if (topicCount !== 100) failures.push(`expected 100 topic records; found ${topicCount}`);
if (labCount !== 10) failures.push(`expected 10 lab records; found ${labCount}`);

for (const record of sourceRecords) {
	const file = record.path.replace('src/content/docs/', 'dist/').replace(/\.md$/, '/index.html');
	if (!existsSync(file)) { failures.push(`${record.recordId}: built page missing at ${file}`); continue; }
	const html = readFileSync(file, 'utf8');
	if (!html.includes(`data-record-id="${record.recordId}"`) || !html.includes('data-reading-tools')) failures.push(`${record.recordId}: built page is missing personal-tool data attributes`);
	const download = readFileSync(record.path, 'utf8').match(/href="(\/downloads\/(?:topic|lab)\/[^"\n]+)"/)?.[1];
	if (download) {
		const downloadedFile = join('dist', download.replace(/^\//, ''));
		if (!existsSync(downloadedFile)) failures.push(`${record.recordId}: Markdown download missing at ${downloadedFile}`);
		else if (readFileSync(downloadedFile, 'utf8').includes('data-reading-tools')) failures.push(`${record.recordId}: personal UI placeholder leaked into Markdown export`);
	}
}

for (const route of ['dist/workspace/index.html', 'dist/en/workspace/index.html']) {
	if (!existsSync(route) || !readFileSync(route, 'utf8').includes('data-reading-workspace')) failures.push(`workspace page missing or unmarked: ${route}`);
}
for (const file of ['dist/index.html', 'dist/en/index.html']) {
	if (!existsSync(file) || !readFileSync(file, 'utf8').includes('workspace/')) failures.push(`home page is missing its workspace link: ${file}`);
}

if (failures.length) {
	console.error(`Stage 5 validation failed (${failures.length} issue(s)):`);
	for (const failure of failures) console.error(`- ${failure}`);
	process.exitCode = 1;
} else {
	console.log(`Stage 5 validation passed: ${topicCount} topics, ${labCount} labs, both workspace locales, and all Markdown exports checked.`);
}
