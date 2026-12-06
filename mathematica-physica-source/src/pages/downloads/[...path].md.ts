import { getCollection } from 'astro:content';
import type { APIRoute, GetStaticPaths } from 'astro';
import research from '../../data/research.json';

const safeSlug = (stableId: string) => stableId.replaceAll('.', '-').toLowerCase();
const referenceById = new Map(research.references.map((reference) => [reference.id, reference]));

export const getStaticPaths = (async () => {
	const entries = await getCollection('docs', ({ data }) => data.contentType === 'topic' || data.contentType === 'lab');

	return entries.map((entry) => {
		const type = entry.data.contentType === 'lab' ? 'lab' : 'topic';
		const stableId = type === 'lab' ? entry.data.labId : entry.data.topicId;
		if (!stableId) throw new Error(`Cannot export ${entry.id}: missing stable ${type} ID`);

		return {
			params: { path: `${type}/${safeSlug(stableId)}` },
			props: { entry, type, stableId },
		};
	});
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
	const { entry, type, stableId } = props as {
		entry: { data: { title: string; status?: string; referenceIds?: string[]; personIds?: string[]; conceptIds?: string[]; relatedTopics?: string[]; prerequisites?: string[] }; body?: string };
		type: 'topic' | 'lab';
		stableId: string;
	};
	const title = entry.data.title;
	const status = entry.data.status ?? 'skeleton';
	const body = (entry.body ?? '')
		.replace(/<div\s+data-reading-tools\b[^>]*><\/div>\s*/g, '')
		.replace(/^<a href="\/downloads\/(?:topic|lab)\/[^"\n]+" download="[^"]+">Markdown olarak indir \(\.md\)<\/a>\s*$/gm, '')
		.replace(/\[([^\]]+)\]\(\/sources\/#([^)]+)\)/g, (_whole, label: string, id: string) => {
			const reference = referenceById.get(id);
			return reference ? `[${label}](${reference.url})` : `${label} (kaynak kimliği: ${id})`;
		})
		.replace(/\[([^\]]+)\]\((\/[^)\s]+)\)/g, (_whole, label: string, path: string) => `${label} (site içi rota: \`${path}\`)`)
		.trim();
	const listField = (name: string, values: string[] = []) => values.length ? `${name}:\n${values.map((value) => `  - ${JSON.stringify(value)}`).join('\n')}` : '';
	const metadata = [
		listField('related_topic_ids', [...new Set([...(entry.data.prerequisites ?? []), ...(entry.data.relatedTopics ?? [])])]),
		listField('reference_ids', entry.data.referenceIds),
		listField('person_ids', entry.data.personIds),
		listField('concept_ids', entry.data.conceptIds),
	].filter(Boolean);
	const markdown = [
		'---',
		`title: ${JSON.stringify(title)}`,
		`record_id: ${JSON.stringify(stableId)}`,
		`record_type: ${type}`,
		`status: ${status}`,
		...metadata,
		'---',
		'',
		`# ${title}`,
		'',
		`> İçerik durumu: ${status === 'skeleton' ? 'iskelet' : status}. Bu dosya, Mathematica Physica yerel prototipinden dışa aktarıldı.`,
		'',
		body,
		'',
	].join('\n');
	const filename = `${type}-${safeSlug(stableId)}.md`;

	return new Response(markdown, {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Content-Disposition': `attachment; filename="${filename}"`,
			'X-Content-Type-Options': 'nosniff',
		},
	});
};
