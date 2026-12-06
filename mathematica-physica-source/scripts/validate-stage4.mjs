import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const docsRoot = join(root, 'src/content/docs');
const registryPath = join(root, 'src/data/research.json');
const directoryPath = join(root, 'src/components/ResearchDirectory.astro');
const failures = [];

if (!existsSync(registryPath)) {
	console.error('Stage 4 validation failed: missing src/data/research.json');
	process.exit(1);
}

const registry = JSON.parse(readFileSync(registryPath, 'utf8'));
const directorySource = readFileSync(directoryPath, 'utf8');
const topics = new Map();
const labs = new Map();

function walk(directory) {
	return readdirSync(directory).flatMap((name) => {
		const path = join(directory, name);
		return statSync(path).isDirectory() ? walk(path) : [path];
	});
}

function field(source, name) {
	const match = source.match(/^---\s*\n([\s\S]*?)\n---/);
	const line = match?.[1].match(new RegExp(`^${name}:\\s*(.*)$`, 'm'))?.[1]?.trim();
	if (!line) return [];
	try {
		const value = JSON.parse(line);
		return Array.isArray(value) ? value : [];
	} catch {
		failures.push(`invalid ${name} array`);
		return [];
	}
}

function uniqueRecords(name, records) {
	if (!Array.isArray(records) || records.length === 0) {
		failures.push(`${name}: expected at least one record`);
		return new Map();
	}
	const map = new Map();
	for (const record of records) {
		if (!record?.id) failures.push(`${name}: record missing id`);
		else if (map.has(record.id)) failures.push(`${name}: duplicate id ${record.id}`);
		else map.set(record.id, record);
	}
	return map;
}

const references = uniqueRecords('references', registry.references);
const people = uniqueRecords('people', registry.people);
const concepts = uniqueRecords('concepts', registry.concepts);
const events = uniqueRecords('timeline', registry.timeline);

for (const path of walk(docsRoot).filter((file) => extname(file).toLowerCase() === '.md')) {
	const source = readFileSync(path, 'utf8');
	const contentType = source.match(/^contentType:\s*['"]?(topic|lab)['"]?\s*$/m)?.[1];
	if (!contentType) continue;
	const idField = contentType === 'topic' ? 'topicId' : 'labId';
	const id = source.match(new RegExp(`^${idField}:\\s*["']?([^"'\\s]+)`, 'm'))?.[1];
	if (!id) {
		failures.push(`${relative(docsRoot, path)}: missing ${idField}`);
		continue;
	}
	const map = contentType === 'topic' ? topics : labs;
	if (map.has(id)) failures.push(`${contentType}: duplicate ${id}`);
	map.set(id, { source, file: path });
}

if (topics.size !== 100) failures.push(`expected 100 topic routes; found ${topics.size}`);
if (labs.size !== 10) failures.push(`expected 10 lab routes; found ${labs.size}`);
if (references.size < 3) failures.push(`expected at least 3 source records; found ${references.size}`);
if (people.size < 3) failures.push(`expected at least 3 people records; found ${people.size}`);
if (events.size < 3) failures.push(`expected at least 3 timeline records; found ${events.size}`);

const recordsByKind = { referenceIds: references, personIds: people, conceptIds: concepts };
const kindByRegistry = { references: 'referenceIds', people: 'personIds', concepts: 'conceptIds' };

for (const [topicId, topic] of topics) {
	for (const [fieldName, records] of Object.entries(recordsByKind)) {
		for (const id of field(topic.source, fieldName)) {
			const record = records.get(id);
			if (!record) failures.push(`${topicId}: ${fieldName} points to missing ${id}`);
			else if (!(record.topicIds ?? []).includes(topicId)) failures.push(`${topicId}: ${fieldName} ${id} is missing reciprocal topicIds`);
		}
	}
	const slug = topicId.replaceAll('.', '-').toLowerCase();
	const href = `/downloads/topic/${slug}.md`;
	const download = `<a href="${href}" download="topic-${slug}.md">Markdown olarak indir (.md)</a>`;
	if (!topic.source.includes(download)) failures.push(`${topicId}: missing same-origin Markdown download link ${href}`);
}

for (const [labId, lab] of labs) {
	const slug = labId.replaceAll('.', '-').toLowerCase();
	const href = `/downloads/lab/${slug}.md`;
	const download = `<a href="${href}" download="lab-${slug}.md">Markdown olarak indir (.md)</a>`;
	if (!lab.source.includes(download)) failures.push(`${labId}: missing same-origin Markdown download link ${href}`);
}

for (const [kind, records] of Object.entries({ references, people, concepts })) {
	const topicField = kindByRegistry[kind];
	for (const [id, record] of records) {
		for (const topicId of record.topicIds ?? []) {
			const topic = topics.get(topicId);
			if (!topic) failures.push(`${kind} ${id}: points to missing topic ${topicId}`);
			else if (!field(topic.source, topicField).includes(id)) failures.push(`${kind} ${id}: topic ${topicId} is missing reciprocal ${topicField}`);
		}
		for (const referenceId of record.referenceIds ?? []) {
			if (!references.has(referenceId)) failures.push(`${kind} ${id}: points to missing reference ${referenceId}`);
		}
		for (const personId of record.personIds ?? []) {
			if (!people.has(personId)) failures.push(`${kind} ${id}: points to missing person ${personId}`);
		}
		for (const conceptId of record.conceptIds ?? []) {
			if (!concepts.has(conceptId)) failures.push(`${kind} ${id}: points to missing concept ${conceptId}`);
		}
	}
}

for (const [id, event] of events) {
	for (const topicId of event.topicIds ?? []) if (!topics.has(topicId)) failures.push(`timeline ${id}: missing topic ${topicId}`);
	for (const referenceId of event.referenceIds ?? []) if (!references.has(referenceId)) failures.push(`timeline ${id}: missing reference ${referenceId}`);
	for (const personId of event.personIds ?? []) if (!people.has(personId)) failures.push(`timeline ${id}: missing person ${personId}`);
}

for (const [term, conceptId, topicId] of [
	['Killing', 'killing-vector', 'F.01'],
	['Killing vector', 'killing-vector', 'F.01'],
	['anisotropy', 'anisotropy', 'G.03'],
	['anizotropi', 'anisotropy', 'G.03'],
]) {
	const concept = concepts.get(conceptId);
	const topic = topics.get(topicId);
	if (!concept?.aliases.includes(term)) failures.push(`search alias missing: ${term}`);
	if (!concept?.topicIds.includes(topicId)) failures.push(`search alias ${term} has no ${topicId} target`);
	if (!topic?.source.includes(term)) failures.push(`${topicId}: Pagefind searchable text is missing ${term}`);
}

for (const feature of ['timeline-person-filter', 'timeline-topic-filter', "addEventListener('change'", 'aria-live="polite"']) {
	if (!directorySource.includes(feature)) failures.push(`timeline filter is missing ${feature}`);
}

for (const [sourceId, reference] of references) {
	if (!reference.url?.startsWith('https://')) failures.push(`source ${sourceId}: missing HTTPS source URL`);
	if (!reference.verifiedAt) failures.push(`source ${sourceId}: missing verification date`);
}

const slugs = new Set();
for (const [type, map] of Object.entries({ topic: topics, lab: labs })) {
	for (const id of map.keys()) {
		const slug = `${type}/${id.replaceAll('.', '-').toLowerCase()}`;
		if (slugs.has(slug)) failures.push(`download slug collision: ${slug}`);
		slugs.add(slug);
	}
}

if (failures.length) {
	console.error(`Stage 4 validation failed (${failures.length}):`);
	for (const failure of failures) console.error(`- ${failure}`);
	process.exit(1);
}

console.log(`Stage 4 validation passed: ${topics.size} topics, ${labs.size} labs, ${references.size} sources, ${people.size} people, ${events.size} timeline events, ${concepts.size} concepts.`);
