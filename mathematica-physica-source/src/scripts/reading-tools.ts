import {
	clearRecords,
	deleteRecord,
	exportReadingData,
	getRecord,
	importReadingData,
	listRecords,
	putRecord,
	readingKey,
	type BookmarkRecord,
	type HighlightRecord,
	type HistoryRecord,
	type NoteRecord,
	type ProgressRecord,
	type RecordType,
	type ProgressStatus,
} from '../lib/reading-store';
import { interfaceText } from '../data/i18n';

type Locale = 'tr' | 'en';
type ReadingCopy = (typeof interfaceText)[Locale]['reading'];

const locale = (): Locale => document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'tr';
const copy = (): ReadingCopy => interfaceText[locale()].reading;
const currentTitle = (): string => document.querySelector('main h1')?.textContent?.trim() || document.title;
const article = (): HTMLElement => document.querySelector<HTMLElement>('main .sl-markdown-content') ?? document.querySelector<HTMLElement>('main') ?? document.body;
const SITE_BASE_PATH = new URL(import.meta.env.BASE_URL, location.origin).pathname;
const SITE_BASE_PREFIX = SITE_BASE_PATH === '/' ? '' : SITE_BASE_PATH.replace(/\/$/, '');

interface OfflinePage {
	url: string;
	title: string;
	savedAt: string;
}

interface OfflineReply {
	ok: boolean;
	pages?: OfflinePage[];
	page?: { url: string; savedAt: string; assetsSaved: number; assetsFailed: number };
	error?: string;
	cleared?: boolean;
}

type OfflineCommand =
	| { type: 'SAVE_PAGE'; url: string; title: string; assets: string[] }
	| { type: 'REMOVE_PAGE'; url: string }
	| { type: 'LIST_PAGES' }
	| { type: 'CLEAR_PAGES' };

let offlineRegistration: Promise<ServiceWorkerRegistration | undefined> | undefined;

function registerOfflineSupport(): Promise<ServiceWorkerRegistration | undefined> {
	if (!('serviceWorker' in navigator) || !window.isSecureContext) return Promise.resolve(undefined);
	const siteBase = new URL(import.meta.env.BASE_URL, location.origin);
	offlineRegistration ??= navigator.serviceWorker.register(new URL('sw.js', siteBase), {
		scope: siteBase.pathname, type: 'module', updateViaCache: 'none',
	}).catch(() => undefined);
	return offlineRegistration;
}

async function offlineController(): Promise<ServiceWorker> {
	const registration = await registerOfflineSupport();
	if (!registration) throw new Error(copy().offlineUnavailable);
	if (navigator.serviceWorker.controller) return navigator.serviceWorker.controller;
	return new Promise((resolve, reject) => {
		const timeout = window.setTimeout(() => {
			navigator.serviceWorker.removeEventListener('controllerchange', onChange);
			reject(new Error(copy().offlineUnavailable));
		}, 5000);
		const onChange = () => {
			const controller = navigator.serviceWorker.controller;
			if (!controller) return;
			window.clearTimeout(timeout);
			navigator.serviceWorker.removeEventListener('controllerchange', onChange);
			resolve(controller);
		};
		navigator.serviceWorker.addEventListener('controllerchange', onChange);
		if (registration.active && navigator.serviceWorker.controller) onChange();
	});
}

async function sendOfflineCommand(command: OfflineCommand): Promise<OfflineReply> {
	const controller = await offlineController();
	return new Promise((resolve, reject) => {
		const channel = new MessageChannel();
		const timeout = window.setTimeout(() => {
			channel.port1.close();
			reject(new Error(copy().offlineUnavailable));
		}, 20_000);
		channel.port1.onmessage = (event: MessageEvent<OfflineReply>) => {
			window.clearTimeout(timeout);
			channel.port1.close();
			if (!event.data?.ok) reject(new Error(event.data?.error || copy().offlineUnavailable));
			else resolve(event.data);
		};
		controller.postMessage(command, [channel.port2]);
	});
}

function currentOfflineAssets(): string[] {
	const assets = new Set<string>();
	const candidates = [
		...performance.getEntriesByType('resource').map((entry) => entry.name),
		...Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][href]'), (link) => link.href),
		...Array.from(document.querySelectorAll<HTMLScriptElement>('script[src]'), (script) => script.src),
		...Array.from(document.querySelectorAll<HTMLImageElement>('img[src]'), (image) => image.src),
	];
	for (const candidate of candidates) {
		try {
			const url = new URL(candidate, location.origin);
			if (url.origin !== location.origin) continue;
		if (url.pathname.startsWith(`${SITE_BASE_PATH}_astro/`)
			|| [`${SITE_BASE_PATH}favicon.svg`, `${SITE_BASE_PATH}favicon.ico`].includes(url.pathname)) assets.add(url.href);
		} catch { /* Ignore malformed or non-URL resource entries. */ }
	}
	return [...assets];
}

const routeForLocale = (route: string, language = locale()): string => {
	const localRoute = route.startsWith(SITE_BASE_PATH) ? `/${route.slice(SITE_BASE_PATH.length)}` : route;
	let localizedRoute = localRoute;
	if (language === 'en' && !localizedRoute.startsWith('/en/')) localizedRoute = `/en${localizedRoute}`;
	if (language === 'tr' && localizedRoute.startsWith('/en/')) localizedRoute = localizedRoute.slice(3);
	return `${SITE_BASE_PREFIX}${localizedRoute}` || SITE_BASE_PATH;
};
const resumeHref = (record: Pick<HistoryRecord, 'route' | 'headingId'>, language = locale()): string => {
	const heading = record.headingId ? `#${encodeURIComponent(record.headingId)}` : '';
	return `${routeForLocale(record.route, language)}?resume=1${heading}`;
};

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string, className?: string): HTMLElementTagNameMap[K] {
	const node = document.createElement(tag);
	if (text !== undefined) node.textContent = text;
	if (className) node.className = className;
	return node;
}

function makeButton(label: string, action: () => void | Promise<void>, className = 'reading-button'): HTMLButtonElement {
	const button = element('button', label, className);
	button.type = 'button';
	button.addEventListener('click', () => {
		void Promise.resolve(action()).catch((error: unknown) => {
			const root = button.closest<HTMLElement>('.reading-tools, .reading-workspace') ?? button.parentElement ?? document.body;
			showMessage(root, error instanceof Error ? error.message : String(error), true);
		});
	});
	return button;
}

function showMessage(root: HTMLElement, message: string, error = false): void {
	let status = root.querySelector<HTMLElement>(':scope > [data-reading-message]');
	if (!status) {
		status = element('p', undefined, 'reading-message');
		status.dataset.readingMessage = '';
		status.setAttribute('role', error ? 'alert' : 'status');
		root.append(status);
	}
	status.setAttribute('role', error ? 'alert' : 'status');
	status.textContent = message;
}

async function offlinePages(): Promise<OfflinePage[]> {
	const result = await sendOfflineCommand({ type: 'LIST_PAGES' });
	return result.pages ?? [];
}

function offlinePageKey(url: string): string {
	const parsed = new URL(url, location.origin);
	parsed.search = '';
	parsed.hash = '';
	return parsed.href;
}

async function syncOfflineButton(button: HTMLButtonElement): Promise<void> {
	try {
		const pages = await offlinePages();
		const saved = pages.some((page) => page.url === offlinePageKey(location.href));
		button.disabled = false;
		button.textContent = saved ? copy().removeOffline : copy().saveOffline;
		button.dataset.offlineSaved = String(saved);
		button.setAttribute('aria-pressed', String(saved));
		button.removeAttribute('title');
	} catch {
		button.disabled = true;
		button.textContent = copy().saveOffline;
		button.title = copy().offlineUnavailable;
	}
}

function defaultHeading(): { id?: string; text?: string } {
	const main = article();
	const headings = [...main.querySelectorAll<HTMLElement>('h2[id], h3[id]')];
	let current: HTMLElement | undefined;
	for (const heading of headings) {
		if (heading.getBoundingClientRect().top <= 170) current = heading;
		else break;
	}
	if (!current && headings.length) current = headings[0];
	return current ? { id: current.id, text: current.childNodes[0]?.textContent?.trim() || current.textContent?.trim() || '' } : {};
}

function precedingHeading(node: Node): HTMLElement | undefined {
	const target = node.nodeType === Node.ELEMENT_NODE ? node as Element : node.parentElement;
	const within = target?.closest('h2[id], h3[id]');
	if (within instanceof HTMLElement) return within;
	let prior: HTMLElement | undefined;
	for (const heading of article().querySelectorAll<HTMLElement>('h2[id], h3[id]')) {
		const relation = heading.compareDocumentPosition(target ?? article());
		if (relation & Node.DOCUMENT_POSITION_FOLLOWING) break;
		prior = heading;
	}
	return prior;
}

function textNodesWithin(root: HTMLElement): Text[] {
	const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
		acceptNode(node) {
			const parent = node.parentElement;
			if (!parent || parent.closest('[data-reading-ui],script,style,textarea,button,select')) return NodeFilter.FILTER_REJECT;
			return node.textContent ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
		},
	});
	const nodes: Text[] = [];
	let next = walker.nextNode();
	while (next) { nodes.push(next as Text); next = walker.nextNode(); }
	return nodes;
}

function combineText(nodes: Text[]): { nodes: Text[]; text: string; starts: number[] } {
	const starts: number[] = [];
	let text = '';
	for (const node of nodes) { starts.push(text.length); text += node.data; }
	return { nodes, text, starts };
}

function pageText(root: HTMLElement): { nodes: Text[]; text: string; starts: number[] } {
	return combineText(textNodesWithin(root));
}

function sectionText(root: HTMLElement, headingId: string): { nodes: Text[]; text: string; starts: number[] } | undefined {
	const heading = document.getElementById(headingId);
	if (!heading || !root.contains(heading)) return undefined;
	const level = Number(heading.tagName.slice(1));
	const nextHeading = [...root.querySelectorAll<HTMLElement>('h2[id], h3[id]')].find((candidate) => {
		const follows = Boolean(heading.compareDocumentPosition(candidate) & Node.DOCUMENT_POSITION_FOLLOWING);
		return follows && Number(candidate.tagName.slice(1)) <= level;
	});
	const range = document.createRange();
	range.setStartAfter(heading);
	if (nextHeading) range.setEndBefore(nextHeading);
	else range.setEnd(root, root.childNodes.length);
	return combineText(textNodesWithin(root).filter((node) => range.intersectsNode(node)));
}

function quoteOffsets(text: string, highlight: HighlightRecord): number[] {
	const offsets: number[] = [];
	let from = 0;
	while (from <= text.length - highlight.quote.length) {
		const index = text.indexOf(highlight.quote, from);
		if (index < 0) break;
		const before = text.slice(Math.max(0, index - highlight.prefix.length), index);
		const after = text.slice(index + highlight.quote.length, index + highlight.quote.length + highlight.suffix.length);
		if (before === highlight.prefix && after === highlight.suffix) offsets.push(index);
		from = index + Math.max(1, highlight.quote.length);
	}
	return offsets;
}

function wrapTextRange(nodes: Text[], starts: number[], start: number, end: number, key: string): void {
	for (let i = nodes.length - 1; i >= 0; i -= 1) {
		const node = nodes[i];
		const nodeStart = starts[i];
		const nodeEnd = nodeStart + node.data.length;
		const rangeStart = Math.max(start, nodeStart);
		const rangeEnd = Math.min(end, nodeEnd);
		if (rangeStart >= rangeEnd || !node.parentNode) continue;
		if (rangeEnd - nodeStart < node.data.length) node.splitText(rangeEnd - nodeStart);
		const selected = rangeStart === nodeStart ? node : node.splitText(rangeStart - nodeStart);
		const mark = element('mark', undefined, 'reading-highlight-mark');
		mark.dataset.highlightKey = key;
		selected.parentNode?.insertBefore(mark, selected);
		mark.append(selected);
	}
}

function locateHighlights(records: HighlightRecord[]): Map<string, 'linked' | 'stale'> {
	const main = article();
	const matches = new Map<string, 'linked' | 'stale'>();
	const occupied = new Map<string, Array<{ start: number; end: number }>>();
	const located: Array<{ record: HighlightRecord; data: { nodes: Text[]; text: string; starts: number[] }; start: number }> = [];
	for (const record of records) {
		const scope = record.headingId ? `heading:${record.headingId}` : 'page';
		const data = record.headingId ? sectionText(main, record.headingId) : pageText(main);
		if (!data) { matches.set(record.key, 'stale'); continue; }
		const candidates = quoteOffsets(data.text, record);
		if (candidates.length !== 1) { matches.set(record.key, 'stale'); continue; }
		const start = candidates[0];
		const end = start + record.quote.length;
		const scopeRanges = occupied.get(scope) ?? [];
		if (scopeRanges.some((range) => start < range.end && end > range.start)) { matches.set(record.key, 'stale'); continue; }
		scopeRanges.push({ start, end });
		occupied.set(scope, scopeRanges);
		matches.set(record.key, 'linked');
		located.push({ record, data, start });
	}
	for (const item of located.sort((a, b) => b.start - a.start)) {
		wrapTextRange(item.data.nodes, item.data.starts, item.start, item.start + item.record.quote.length, item.record.key);
	}
	return matches;
}

function clearRenderedHighlights(): void {
	const marks = [...article().querySelectorAll<HTMLElement>('mark.reading-highlight-mark')].reverse();
	for (const mark of marks) mark.replaceWith(...Array.from(mark.childNodes));
}

function asRecordType(value: string | undefined): RecordType {
	return value === 'lab' ? 'lab' : 'topic';
}

function makePageRecordBase(recordId: string, recordType: RecordType, heading?: HTMLElement) {
	const cleanHeading = heading?.cloneNode(true) as HTMLElement | undefined;
	cleanHeading?.querySelectorAll('[data-reading-ui]').forEach((node) => node.remove());
	return {
		recordId,
		recordType,
		title: currentTitle(),
		route: location.pathname,
		...(heading?.id ? { headingId: heading.id, headingText: cleanHeading?.textContent?.trim() || '' } : {}),
	};
}

function renderNoteEditor(
	container: HTMLElement,
	recordId: string,
	recordType: RecordType,
	heading?: HTMLElement,
): void {
	container.replaceChildren();
	container.dataset.readingUi = '';
	void (async () => {
		const c = copy();
		const key = readingKey.note(recordId, heading?.id);
		const existing = await getRecord(key) as NoteRecord | undefined;
		const textarea = element('textarea', undefined, 'reading-textarea');
		textarea.rows = 4;
		textarea.maxLength = 200_000;
		textarea.placeholder = c.notePlaceholder;
		textarea.value = existing?.text ?? '';
		const actions = element('div', undefined, 'reading-actions');
		actions.append(makeButton(c.saveNote, async () => {
			const text = textarea.value.trim();
			if (!text) { showMessage(container, c.notePlaceholder, true); return; }
			const now = new Date().toISOString();
			await putRecord({ kind: 'note', key, ...makePageRecordBase(recordId, recordType, heading), text, createdAt: existing?.createdAt ?? now, updatedAt: now });
			container.hidden = true;
			showMessage(container.parentElement ?? container, c.saved);
		}, 'reading-button reading-button-primary'));
		if (existing) actions.append(makeButton(c.deleteNote, async () => {
			await deleteRecord(key);
			container.hidden = true;
			showMessage(container.parentElement ?? container, c.saved);
		}));
		actions.append(makeButton(c.cancel, () => { container.hidden = true; }));
		container.append(textarea, actions);
	})().catch((error: unknown) => showMessage(container, error instanceof Error ? error.message : String(error), true));
}

async function renderPageHighlights(root: HTMLElement, recordId: string, recordType: RecordType): Promise<void> {
	const c = copy();
	clearRenderedHighlights();
	const highlights = (await listRecords('highlight')).filter((record): record is HighlightRecord => record.recordId === recordId && record.recordType === recordType);
	const matchStates = locateHighlights(highlights);
	for (const record of highlights) {
		const state = matchStates.get(record.key) ?? 'stale';
		if (record.linkStatus !== state) await putRecord({ ...record, linkStatus: state, updatedAt: new Date().toISOString() });
	}
	let section = root.querySelector<HTMLElement>('[data-reading-highlights]');
	if (!section) {
		section = element('section', undefined, 'reading-saved-highlights');
		section.dataset.readingHighlights = '';
		section.dataset.readingUi = '';
		root.append(section);
	}
	section.replaceChildren();
	section.append(element('h3', c.highlights));
	if (!highlights.length) { section.append(element('p', c.noHighlights)); return; }
	for (const record of highlights) {
		const item = element('article', undefined, 'reading-record');
		item.append(element('blockquote', `“${record.quote}”`));
		const state = matchStates.get(record.key) ?? 'stale';
		item.append(element('p', state === 'linked' ? c.linked : c.stale, state === 'linked' ? 'reading-match-linked' : 'reading-match-stale'));
		const note = element('textarea', undefined, 'reading-textarea');
		note.rows = 2;
		note.maxLength = 200_000;
		note.placeholder = c.highlightNote;
		note.value = record.note;
		const actions = element('div', undefined, 'reading-actions');
		actions.append(makeButton(c.saveNote, async () => {
			await putRecord({ ...record, note: note.value, updatedAt: new Date().toISOString() });
			showMessage(root, c.saved);
		}, 'reading-button reading-button-primary'));
		actions.append(makeButton(c.deleteHighlight, async () => {
			await deleteRecord(record.key);
			await renderPageHighlights(root, recordId, recordType);
		}, 'reading-button reading-button-danger'));
		item.append(note, actions);
		section.append(item);
	}
}

async function renderPageTools(root: HTMLElement): Promise<void> {
	const recordId = root.dataset.recordId;
	if (!recordId) return;
	const recordType = asRecordType(root.dataset.recordType);
	if (!root.dataset.initialized) {
		root.dataset.initialized = 'true';
		root.dataset.readingUi = '';
		root.classList.add('reading-tools');
		const c = copy();
		const toolbar = element('div', undefined, 'reading-toolbar');
		const statusLabel = element('label', undefined, 'reading-label');
		statusLabel.textContent = c.status;
		const status = element('select', undefined, 'reading-select');
		status.setAttribute('aria-label', c.status);
		for (const [value, label] of [['unread', c.unread], ['reading', c.reading], ['completed', c.completed]] as const) {
			const option = element('option', label);
			option.value = value;
			status.append(option);
		}
		statusLabel.append(status);
		toolbar.append(statusLabel);
		const progress = await getRecord(readingKey.progress(recordId)) as ProgressRecord | undefined;
		status.value = progress?.status ?? 'unread';
		status.addEventListener('change', async () => {
			try {
				await putRecord({ kind: 'progress', key: readingKey.progress(recordId), recordId, recordType, status: status.value as ProgressStatus, updatedAt: new Date().toISOString() });
				showMessage(root, c.saved);
			} catch (error) { showMessage(root, error instanceof Error ? error.message : String(error), true); }
		});
		const pageBookmark = await getRecord(readingKey.bookmark(recordId)) as BookmarkRecord | undefined;
		const bookmarkButton = makeButton(pageBookmark ? c.bookmarkedPage : c.bookmarkPage, async () => {
			const existing = await getRecord(readingKey.bookmark(recordId));
			if (existing) await deleteRecord(existing.key);
			else {
				const now = new Date().toISOString();
				await putRecord({ kind: 'bookmark', key: readingKey.bookmark(recordId), ...makePageRecordBase(recordId, recordType), createdAt: now, updatedAt: now });
			}
			bookmarkButton.textContent = existing ? c.bookmarkPage : c.bookmarkedPage;
			bookmarkButton.setAttribute('aria-pressed', String(!existing));
		});
		bookmarkButton.setAttribute('aria-pressed', String(Boolean(pageBookmark)));
		toolbar.append(bookmarkButton);
		const offlineButton = makeButton(c.saveOffline, async () => {
			if (offlineButton.dataset.offlineSaved === 'true') {
				await sendOfflineCommand({ type: 'REMOVE_PAGE', url: location.href });
				showMessage(root, c.offlineRemoved);
			} else {
				offlineButton.disabled = true;
				offlineButton.textContent = c.offlineSaving;
				const result = await sendOfflineCommand({ type: 'SAVE_PAGE', url: location.href, title: currentTitle(), assets: currentOfflineAssets() });
				showMessage(root, result.page?.assetsFailed ? c.offlineAssetsPartial : c.offlineSaved);
			}
			await syncOfflineButton(offlineButton);
		}, 'reading-button reading-button-primary');
		offlineButton.setAttribute('aria-pressed', 'false');
		toolbar.append(offlineButton);
		void syncOfflineButton(offlineButton);
		const pageNoteButton = makeButton(c.addNote, () => {
			pageNote.hidden = !pageNote.hidden;
			if (!pageNote.hidden) renderNoteEditor(pageNote, recordId, recordType);
		});
		toolbar.append(pageNoteButton);
		const highlightButton = makeButton(c.highlightSelection, async () => {
			const selection = window.getSelection();
			if (!selection || selection.isCollapsed || !selection.toString().trim()) return;
			const quote = selection.toString();
			const main = article();
			const range = selection.getRangeAt(0);
			const heading = precedingHeading(range.startContainer);
			const data = heading ? sectionText(main, heading.id) ?? pageText(main) : pageText(main);
			const startNode = range.startContainer.nodeType === Node.TEXT_NODE ? range.startContainer as Text : undefined;
			const nodeIndex = startNode ? data.nodes.indexOf(startNode) : -1;
			let start = nodeIndex >= 0 ? data.starts[nodeIndex] + range.startOffset : data.text.indexOf(quote);
			let quoteIndex = data.text.startsWith(quote, start) ? start : data.text.indexOf(quote, Math.max(0, start - 3));
			if (quoteIndex < 0) quoteIndex = data.text.indexOf(quote);
			if (quoteIndex < 0) return;
			start = quoteIndex;
			const now = new Date().toISOString();
			const id = crypto.randomUUID();
			const record: HighlightRecord = {
				kind: 'highlight', key: readingKey.highlight(recordId, id), ...makePageRecordBase(recordId, recordType, heading),
				quote, prefix: data.text.slice(Math.max(0, start - 40), start), suffix: data.text.slice(start + quote.length, start + quote.length + 40),
				note: '', createdAt: now, updatedAt: now,
			};
			await putRecord(record);
			selection.removeAllRanges();
			await renderPageHighlights(root, recordId, recordType);
		}, 'reading-button reading-highlight-action');
		highlightButton.disabled = true;
		toolbar.append(highlightButton);
		root.append(toolbar);
		const pageNote = element('div', undefined, 'reading-note-panel');
		pageNote.hidden = true;
		root.append(pageNote);
		const hint = element('p', c.privacyNotice, 'reading-privacy-note');
		root.append(hint);
		const message = element('p', undefined, 'reading-message');
		message.dataset.readingMessage = '';
		message.setAttribute('role', 'status');
		root.append(message);
		const updateSelectionButton = () => {
			const selection = window.getSelection();
			const hasSelection = Boolean(selection && !selection.isCollapsed && selection.toString().trim() && article().contains(selection.anchorNode));
			highlightButton.disabled = !hasSelection;
		};
		document.addEventListener('selectionchange', updateSelectionButton);
		root.addEventListener('astro:before-swap', () => document.removeEventListener('selectionchange', updateSelectionButton), { once: true });
		await renderPageHighlights(root, recordId, recordType);
	}

	const main = article();
	for (const heading of main.querySelectorAll<HTMLElement>('h2[id], h3[id]')) {
		if (heading.querySelector('[data-reading-section-control]')) continue;
		const control = element('span', undefined, 'reading-section-controls');
		control.dataset.readingUi = '';
		control.dataset.readingSectionControl = '';
		const c = copy();
		const bookmark = makeButton(c.bookmarkSection, async () => {
			const key = readingKey.bookmark(recordId, heading.id);
			const existing = await getRecord(key);
			if (existing) await deleteRecord(key);
			else {
				const now = new Date().toISOString();
				await putRecord({ kind: 'bookmark', key, ...makePageRecordBase(recordId, recordType, heading), createdAt: now, updatedAt: now });
			}
			bookmark.textContent = existing ? c.bookmarkSection : c.removeBookmark;
			bookmark.setAttribute('aria-pressed', String(!existing));
		});
		void getRecord(readingKey.bookmark(recordId, heading.id)).then((saved) => {
			if (saved) { bookmark.textContent = c.removeBookmark; bookmark.setAttribute('aria-pressed', 'true'); }
		}).catch((error: unknown) => showMessage(root, error instanceof Error ? error.message : String(error), true));
		const notePanel = element('div', undefined, 'reading-note-panel');
		notePanel.hidden = true;
		const noteButton = makeButton(c.addNote, () => {
			notePanel.hidden = !notePanel.hidden;
			if (!notePanel.hidden) renderNoteEditor(notePanel, recordId, recordType, heading);
		});
		control.append(bookmark, noteButton);
		heading.append(control);
		heading.insertAdjacentElement('afterend', notePanel);
	}

	const storedHistory = await getRecord(readingKey.history(recordId)) as HistoryRecord | undefined;
	const resumeRequested = new URLSearchParams(location.search).get('resume') === '1';
	if (!root.dataset.historyStarted) {
		root.dataset.historyStarted = 'true';
		if (resumeRequested && storedHistory) {
			setTimeout(() => {
				window.scrollTo({ top: storedHistory.scrollY, behavior: 'instant' as ScrollBehavior });
				void recordHistory(recordId, recordType);
			}, 100);
			const cleanUrl = new URL(location.href);
			cleanUrl.searchParams.delete('resume');
			history.replaceState(null, '', cleanUrl);
		} else await recordHistory(recordId, recordType);
		let timer: ReturnType<typeof setTimeout> | undefined;
		window.addEventListener('scroll', () => {
			if (timer) clearTimeout(timer);
			timer = setTimeout(() => { void recordHistory(recordId, recordType); }, 600);
		}, { passive: true });
	}
}

async function recordHistory(recordId: string, recordType: RecordType): Promise<void> {
	const current = defaultHeading();
	const now = new Date().toISOString();
	const record: HistoryRecord = {
		kind: 'history', key: readingKey.history(recordId), recordId, recordType,
		title: currentTitle(), route: location.pathname,
		...(current.id ? { headingId: current.id, headingText: current.text } : {}),
		scrollY: Math.max(0, window.scrollY), visitedAt: now, updatedAt: now,
	};
	await putRecord(record);
	const historyRecords = (await listRecords('history')).filter((record): record is HistoryRecord => record.kind === 'history').sort((a, b) => Date.parse(b.visitedAt) - Date.parse(a.visitedAt));
	for (const old of historyRecords.slice(50)) await deleteRecord(old.key);
}

function sectionFor(title: string): HTMLElement {
	const section = element('section', undefined, 'reading-workspace-section');
	section.append(element('h2', title));
	return section;
}

function recordLink(record: Pick<HistoryRecord, 'route' | 'headingId'>, label: string, resume = false): HTMLAnchorElement {
	const link = element('a', label, 'reading-record-link');
	const route = routeForLocale(record.route);
	link.href = resume ? resumeHref(record) : `${route}${record.headingId ? `#${encodeURIComponent(record.headingId)}` : ''}`;
	return link;
}

function displayTitle(record: { recordId: string; title: string }): string {
	const prefix = `${record.recordId} — `;
	return record.title.startsWith(prefix) ? record.title : `${prefix}${record.title}`;
}

function renderEmpty(parent: HTMLElement, text: string): void { parent.append(element('p', text, 'reading-empty')); }

async function renderOfflinePages(root: HTMLElement, content: HTMLElement): Promise<void> {
	const c = copy();
	const section = sectionFor(c.offlineSection);
	section.append(element('p', c.offlineNotice, 'reading-privacy-note'));
	let pages: OfflinePage[];
	try {
		pages = await offlinePages();
	} catch {
		renderEmpty(section, c.offlineUnavailable);
		content.append(section);
		return;
	}

	if (!pages.length) renderEmpty(section, c.noOfflinePages);
	else {
		const list = element('ul', undefined, 'reading-record-list');
		for (const page of pages) {
			let url: URL;
			try { url = new URL(page.url); } catch { continue; }
			if (url.origin !== location.origin) continue;
			const item = element('li');
			const link = element('a', page.title, 'reading-record-link');
			link.href = url.pathname;
			item.append(link);
			if (page.savedAt) {
				const time = element('time', new Date(page.savedAt).toLocaleString(locale() === 'tr' ? 'tr-TR' : 'en-GB'));
				time.dateTime = page.savedAt;
				item.append(element('span', ' · '), time);
			}
			item.append(makeButton(c.remove, async () => {
				await sendOfflineCommand({ type: 'REMOVE_PAGE', url: page.url });
				await renderWorkspaceContent(root);
			}));
			list.append(item);
		}
		if (list.children.length) section.append(list);
		section.append(makeButton(c.clearOffline, async () => {
			if (!window.confirm(c.confirmClearOffline)) return;
			await sendOfflineCommand({ type: 'CLEAR_PAGES' });
			await renderWorkspaceContent(root);
			showMessage(root, c.offlineCleared);
		}, 'reading-button reading-button-danger'));
	}
	content.append(section);
}

async function initWorkspace(root: HTMLElement): Promise<void> {
	if (root.dataset.initialized) return;
	root.dataset.initialized = 'true';
	root.dataset.readingUi = '';
	root.classList.add('reading-workspace');
	const c = copy();
	const privacy = element('p', c.privacyNotice, 'reading-privacy-note');
	root.append(privacy);
	const status = element('p', undefined, 'reading-message');
	status.dataset.readingMessage = '';
	status.setAttribute('role', 'status');
	root.append(status);
	const toolbar = element('div', undefined, 'reading-actions reading-backup-actions');
	const exportButton = makeButton(c.export, async () => {
		const backup = await exportReadingData();
		const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }));
		const anchor = element('a', c.export);
		anchor.href = url;
		anchor.download = `mathematica-physica-reading-${new Date().toISOString().slice(0, 10)}.json`;
		anchor.click();
		setTimeout(() => URL.revokeObjectURL(url), 1000);
		showMessage(root, `${backup.records.length} ${c.imported}.`);
	}, 'reading-button reading-button-primary');
	const fileLabel = element('label', c.import, 'reading-button');
	const fileInput = element('input');
	fileInput.type = 'file';
	fileInput.accept = 'application/json,.json';
	fileInput.className = 'reading-file-input';
	fileLabel.append(fileInput);
	fileInput.addEventListener('change', async () => {
		const file = fileInput.files?.[0];
		if (!file) return;
		try {
			const result = await importReadingData(JSON.parse(await file.text()));
			showMessage(root, `${result.imported} ${c.imported}; ${result.keptLocal} ${c.keptLocal}.`);
			await renderWorkspaceContent(root);
		} catch (error) {
			showMessage(root, error instanceof Error ? error.message : c.importError, true);
		}
		fileInput.value = '';
	});
	const clearHistoryButton = makeButton(c.clearHistory, async () => {
		if (!window.confirm(c.confirmHistory)) return;
		await clearRecords('history');
		await renderWorkspaceContent(root);
		showMessage(root, c.saved);
	});
	const clearAllButton = makeButton(c.clearAll, async () => {
		if (!window.confirm(c.confirmClearAll)) return;
		if ('serviceWorker' in navigator && window.isSecureContext) {
			await sendOfflineCommand({ type: 'CLEAR_PAGES' });
		}
		await clearRecords();
		await renderWorkspaceContent(root);
		showMessage(root, c.saved);
	}, 'reading-button reading-button-danger');
	toolbar.append(exportButton, fileLabel, clearHistoryButton, clearAllButton);
	root.append(toolbar);
	const content = element('div', undefined, 'reading-workspace-content');
	content.dataset.workspaceContent = '';
	root.append(content);
	await renderWorkspaceContent(root);
}

async function renderWorkspaceContent(root: HTMLElement): Promise<void> {
	const content = root.querySelector<HTMLElement>('[data-workspace-content]');
	if (!content) return;
	content.replaceChildren();
	const c = copy();
	const records = await listRecords();
	const histories = records.filter((record): record is HistoryRecord => record.kind === 'history').sort((a, b) => Date.parse(b.visitedAt) - Date.parse(a.visitedAt));
	const progress = records.filter((record): record is ProgressRecord => record.kind === 'progress').sort((a, b) => a.recordId.localeCompare(b.recordId));
	const bookmarks = records.filter((record): record is BookmarkRecord => record.kind === 'bookmark').sort((a, b) => a.recordId.localeCompare(b.recordId));
	const notes = records.filter((record): record is NoteRecord => record.kind === 'note').sort((a, b) => a.recordId.localeCompare(b.recordId));
	const highlights = records.filter((record): record is HighlightRecord => record.kind === 'highlight').sort((a, b) => a.recordId.localeCompare(b.recordId));

	const historySection = sectionFor(c.recent);
	if (histories.length) {
		const list = element('ul', undefined, 'reading-record-list');
		for (const record of histories) {
			const item = element('li');
			item.append(recordLink(record, displayTitle(record), true));
			if (record.headingText) item.append(element('span', ` · ${record.headingText}`, 'reading-record-detail'));
			const time = element('time', new Date(record.visitedAt).toLocaleString(locale() === 'tr' ? 'tr-TR' : 'en-GB'));
			time.dateTime = record.visitedAt;
			item.append(element('span', ' · '), time);
			list.append(item);
		}
		historySection.append(list);
	} else renderEmpty(historySection, c.noRecords);
	content.append(historySection);

	const progressSection = sectionFor(c.progressSection);
	if (progress.length) {
		const list = element('ul', undefined, 'reading-record-list');
		for (const record of progress) {
			const item = element('li');
			item.append(element('span', `${record.recordId} · ${record.status === 'completed' ? c.completed : record.status === 'reading' ? c.reading : c.unread}`));
			list.append(item);
		}
		progressSection.append(list);
	} else renderEmpty(progressSection, c.noRecords);
	content.append(progressSection);

	const bookmarkSection = sectionFor(c.bookmarks);
	if (bookmarks.length) {
		const list = element('ul', undefined, 'reading-record-list');
		for (const record of bookmarks) {
			const item = element('li');
			item.append(recordLink(record, record.headingText ? `${record.recordId} — ${record.headingText}` : displayTitle(record)));
			item.append(makeButton(c.remove, async () => { await deleteRecord(record.key); await renderWorkspaceContent(root); }));
			list.append(item);
		}
		bookmarkSection.append(list);
	} else renderEmpty(bookmarkSection, c.noRecords);
	content.append(bookmarkSection);

	const noteSection = sectionFor(c.notes);
	if (notes.length) {
		for (const record of notes) {
			const item = element('article', undefined, 'reading-record');
			item.append(recordLink(record, record.headingText ? `${record.recordId} — ${record.headingText}` : displayTitle(record)));
			const textarea = element('textarea', undefined, 'reading-textarea');
			textarea.value = record.text;
			textarea.rows = 4;
			textarea.maxLength = 200_000;
			const actions = element('div', undefined, 'reading-actions');
			actions.append(makeButton(c.saveNote, async () => { await putRecord({ ...record, text: textarea.value, updatedAt: new Date().toISOString() }); showMessage(root, c.saved); }));
			actions.append(makeButton(c.deleteNote, async () => { await deleteRecord(record.key); await renderWorkspaceContent(root); }));
			item.append(textarea, actions);
			noteSection.append(item);
		}
	} else renderEmpty(noteSection, c.noRecords);
	content.append(noteSection);

	const highlightSection = sectionFor(c.highlights);
	if (highlights.length) {
		for (const record of highlights) {
			const item = element('article', undefined, 'reading-record');
			item.append(recordLink(record, record.headingText ? `${record.recordId} — ${record.headingText}` : displayTitle(record)));
			item.append(element('blockquote', `“${record.quote}”`));
			if (record.linkStatus === 'stale') item.append(element('p', c.stale, 'reading-match-stale'));
			const textarea = element('textarea', undefined, 'reading-textarea');
			textarea.value = record.note;
			textarea.rows = 2;
			textarea.placeholder = c.highlightNote;
			const actions = element('div', undefined, 'reading-actions');
			actions.append(makeButton(c.saveNote, async () => { await putRecord({ ...record, note: textarea.value, updatedAt: new Date().toISOString() }); showMessage(root, c.saved); }));
			actions.append(makeButton(c.deleteHighlight, async () => { await deleteRecord(record.key); await renderWorkspaceContent(root); }));
			item.append(textarea, actions);
			highlightSection.append(item);
		}
	} else renderEmpty(highlightSection, c.noRecords);
	content.append(highlightSection);

	await renderOfflinePages(root, content);
}

async function renderResumeLink(root: HTMLElement): Promise<void> {
	if (root.dataset.initialized) return;
	root.dataset.initialized = 'true';
	try {
		const histories = (await listRecords('history')).filter((record): record is HistoryRecord => record.kind === 'history').sort((a, b) => Date.parse(b.visitedAt) - Date.parse(a.visitedAt));
		const latest = histories[0] as HistoryRecord | undefined;
		if (!latest) { root.hidden = true; return; }
		root.hidden = false;
		root.replaceChildren();
		const label = element('span', `${copy().resume}: `);
		const anchor = recordLink(latest, displayTitle(latest));
		anchor.href = resumeHref(latest, root.dataset.locale === 'en' ? 'en' : 'tr');
		root.append(label, anchor);
		if (latest.headingText) root.append(element('span', ` · ${latest.headingText}`));
	} catch {
		root.hidden = true;
	}
}

let initialization: Promise<void> | undefined;

export function initReadingTools(): Promise<void> {
	if (initialization) return initialization;
	initialization = (async () => {
		await registerOfflineSupport();
		if (document.querySelector('[data-reading-tools]')) {
			for (const root of document.querySelectorAll<HTMLElement>('[data-reading-tools]')) {
				try { await renderPageTools(root); }
				catch (error) { showMessage(root, error instanceof Error ? error.message : String(error), true); }
			}
		}
		for (const root of document.querySelectorAll<HTMLElement>('[data-reading-workspace]')) {
			try { await initWorkspace(root); }
			catch (error) { showMessage(root, error instanceof Error ? error.message : String(error), true); }
		}
		for (const root of document.querySelectorAll<HTMLElement>('[data-reading-resume]')) await renderResumeLink(root);
	})().finally(() => { initialization = undefined; });
	return initialization;
}
