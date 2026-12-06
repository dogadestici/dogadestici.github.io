import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				contentType: z.enum(['topic', 'lab', 'catalog', 'path']).optional(),
				status: z.enum(['skeleton', 'draft', 'ready']).optional(),
				topicId: z.string().optional(),
				labId: z.string().optional(),
				catalogId: z.string().optional(),
				groupCode: z.enum(['0', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']).optional(),
				prerequisites: z.array(z.string()).optional(),
				prerequisiteReview: z.enum(['mapped', 'foundational', 'pending']).optional(),
				relatedTopics: z.array(z.string()).optional(),
			referenceIds: z.array(z.string()).optional(),
			personIds: z.array(z.string()).optional(),
			conceptIds: z.array(z.string()).optional(),
				scope: z.string().optional(),
				outline: z.array(z.string()).optional(),
				catalogFields: z.array(z.string()).optional(),
			}),
		}),
	}),
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
