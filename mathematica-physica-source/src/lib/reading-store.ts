export type RecordType = 'topic' | 'lab';
export type ProgressStatus = 'unread' | 'reading' | 'completed';
export type RecordKind = 'progress' | 'bookmark' | 'history' | 'note' | 'highlight';

interface BaseRecord {
	key: string;
	kind: RecordKind;
	recordId: string;
	recordType: RecordType;
	updatedAt: string;
}

export interface ProgressRecord extends BaseRecord {
	kind: 'progress';
	status: ProgressStatus;
}

export interface BookmarkRecord extends BaseRecord {
	kind: 'bookmark';
	title: string;
	route: string;
	headingId?: string;
	headingText?: string;
	createdAt: string;
}

export interface HistoryRecord extends BaseRecord {
	kind: 'history';
	title: string;
	route: string;
	headingId?: string;
	headingText?: string;
	scrollY: number;
	visitedAt: string;
}

export interface NoteRecord extends BaseRecord {
	kind: 'note';
	title: string;
	route: string;
	headingId?: string;
	headingText?: string;
	text: string;
	createdAt: string;
}

export interface HighlightRecord extends BaseRecord {
	kind: 'highlight';
	title: string;
	route: string;
	headingId?: string;
	headingText?: string;
	quote: string;
	prefix: string;
	suffix: string;
	note: string;
	linkStatus?: 'linked' | 'stale';
	createdAt: string;
}

export type ReadingRecord = ProgressRecord | BookmarkRecord | HistoryRecord | NoteRecord | HighlightRecord;

export interface ReadingExport {
	app: 'mathematica-physica';
	schemaVersion: 1;
	exportedAt: string;
	records: ReadingRecord[];
}

const DATABASE_NAME = 'mathematica-physica-reading';
const DATABASE_VERSION = 1;
const STORE_NAME = 'records';
const LOCAL_ORIGIN = 'https://mathematica-physica.invalid';

function message(tr: string, en: string): string {
	return typeof document !== 'undefined' && document.documentElement.lang.toLowerCase().startsWith('en') ? en : tr;
}

function validInternalRoute(value: unknown): value is string {
	if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || value.includes('\\') || /[\u0000-\u001f]/.test(value)) return false;
	try { return new URL(value, LOCAL_ORIGIN).origin === LOCAL_ORIGIN; }
	catch { return false; }
}

export const readingKey = {
	progress: (recordId: string) => `progress:${recordId}`,
	bookmark: (recordId: string, headingId?: string) => `bookmark:${recordId}:${headingId || 'page'}`,
	history: (recordId: string) => `history:${recordId}`,
	note: (recordId: string, headingId?: string) => `note:${recordId}:${headingId || 'page'}`,
	highlight: (recordId: string, id: string) => `highlight:${recordId}:${id}`,
};

function asPromise<T>(request: IDBRequest<T>): Promise<T> {
	return new Promise((resolve, reject) => {
		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error ?? new Error(message('Tarayıcı veritabanı isteği başarısız oldu.', 'The browser database request failed.')));
	});
}

function transactionDone(transaction: IDBTransaction): Promise<void> {
	return new Promise((resolve, reject) => {
		transaction.oncomplete = () => resolve();
		transaction.onabort = transaction.onerror = () => reject(transaction.error ?? new Error(message('Tarayıcı veritabanı işlemi tamamlanamadı.', 'The browser database transaction could not be completed.')));
	});
}

export function openReadingStore(): Promise<IDBDatabase> {
	if (typeof indexedDB === 'undefined') {
		return Promise.reject(new Error(message('Bu tarayıcı IndexedDB depolamasını kullanamıyor.', 'This browser does not support IndexedDB storage.')));
	}
	return new Promise((resolve, reject) => {
		const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
		request.onupgradeneeded = () => {
			const database = request.result;
			if (!database.objectStoreNames.contains(STORE_NAME)) {
				const store = database.createObjectStore(STORE_NAME, { keyPath: 'key' });
				store.createIndex('kind', 'kind', { unique: false });
				store.createIndex('recordId', 'recordId', { unique: false });
				store.createIndex('updatedAt', 'updatedAt', { unique: false });
			}
		};
		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error ?? new Error(message('Kişisel çalışma veritabanı açılamadı.', 'The personal workspace database could not be opened.')));
		request.onblocked = () => reject(new Error(message('Veritabanı güncellemesi başka bir açık sekme tarafından bekletiliyor. Diğer Mathematica Physica sekmelerini kapatıp yeniden deneyin.', 'A database update is waiting for another open tab. Close other Mathematica Physica tabs and try again.')));
	});
}

function isObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validTimestamp(value: unknown): value is string {
	return typeof value === 'string' && Number.isFinite(Date.parse(value));
}

function validShortText(value: unknown, max = 1000): value is string {
	return typeof value === 'string' && value.length <= max;
}

function validateRecord(value: unknown): value is ReadingRecord {
	if (!isObject(value)) return false;
	const { key, kind, recordId, recordType, updatedAt } = value;
	if (typeof key !== 'string' || typeof recordId !== 'string' || !/^[A-Z0-9]+\.\d{2}$/.test(recordId)) return false;
	if (recordType !== 'topic' && recordType !== 'lab') return false;
	if (!validTimestamp(updatedAt) || typeof kind !== 'string') return false;
	if (kind === 'progress') {
		return key === readingKey.progress(recordId) && ['unread', 'reading', 'completed'].includes(String(value.status));
	}
	if (!['bookmark', 'history', 'note', 'highlight'].includes(kind)) return false;
	if (!validShortText(value.title, 500) || !validInternalRoute(value.route)) return false;
	if (value.headingId !== undefined && !validShortText(value.headingId, 300)) return false;
	if (value.headingText !== undefined && !validShortText(value.headingText, 500)) return false;
	if (kind === 'bookmark') {
		return key === readingKey.bookmark(recordId, typeof value.headingId === 'string' ? value.headingId : undefined) && validTimestamp(value.createdAt);
	}
	if (kind === 'history') {
		return key === readingKey.history(recordId) && validTimestamp(value.visitedAt) && typeof value.scrollY === 'number' && Number.isFinite(value.scrollY) && value.scrollY >= 0;
	}
	if (kind === 'note') {
		return key === readingKey.note(recordId, typeof value.headingId === 'string' ? value.headingId : undefined) && validTimestamp(value.createdAt) && validShortText(value.text, 200_000);
	}
	return kind === 'highlight'
		&& key.startsWith(readingKey.highlight(recordId, ''))
		&& validTimestamp(value.createdAt)
		&& typeof value.quote === 'string' && value.quote.length > 0 && value.quote.length <= 5000
		&& validShortText(value.prefix, 500) && validShortText(value.suffix, 500)
		&& validShortText(value.note, 200_000)
		&& (value.linkStatus === undefined || value.linkStatus === 'linked' || value.linkStatus === 'stale');
}

export async function getRecord(key: string): Promise<ReadingRecord | undefined> {
	const database = await openReadingStore();
	try {
		const transaction = database.transaction(STORE_NAME, 'readonly');
		return await asPromise(transaction.objectStore(STORE_NAME).get(key)) as ReadingRecord | undefined;
	} finally {
		database.close();
	}
}

export async function listRecords(kind?: RecordKind): Promise<ReadingRecord[]> {
	const database = await openReadingStore();
	try {
		const transaction = database.transaction(STORE_NAME, 'readonly');
		const store = transaction.objectStore(STORE_NAME);
		const values = kind ? await asPromise(store.index('kind').getAll(kind)) : await asPromise(store.getAll());
		return (values as unknown[]).filter(validateRecord);
	} finally {
		database.close();
	}
}

export async function putRecord(record: ReadingRecord): Promise<void> {
	if (!validateRecord(record)) throw new Error(message('Kaydedilecek kişisel kayıt geçerli biçimde değil.', 'The personal record is not in a valid format.'));
	const database = await openReadingStore();
	try {
		const transaction = database.transaction(STORE_NAME, 'readwrite');
		transaction.objectStore(STORE_NAME).put(record);
		await transactionDone(transaction);
	} finally {
		database.close();
	}
}

export async function deleteRecord(key: string): Promise<void> {
	const database = await openReadingStore();
	try {
		const transaction = database.transaction(STORE_NAME, 'readwrite');
		transaction.objectStore(STORE_NAME).delete(key);
		await transactionDone(transaction);
	} finally {
		database.close();
	}
}

export async function clearRecords(kind?: RecordKind): Promise<void> {
	const database = await openReadingStore();
	try {
		const transaction = database.transaction(STORE_NAME, 'readwrite');
		const store = transaction.objectStore(STORE_NAME);
		if (!kind) store.clear();
		else {
			const request = store.index('kind').openCursor(IDBKeyRange.only(kind));
			request.onsuccess = () => {
				const cursor = request.result;
				if (cursor) { cursor.delete(); cursor.continue(); }
			};
		}
		await transactionDone(transaction);
	} finally {
		database.close();
	}
}

export async function exportReadingData(): Promise<ReadingExport> {
	return {
		app: 'mathematica-physica',
		schemaVersion: DATABASE_VERSION,
		exportedAt: new Date().toISOString(),
		records: await listRecords(),
	};
}

function recordTimestamp(record: ReadingRecord): number {
	return Date.parse(record.kind === 'history' ? record.visitedAt : record.updatedAt);
}

export async function importReadingData(value: unknown): Promise<{ imported: number; keptLocal: number }> {
	if (!isObject(value) || value.app !== 'mathematica-physica' || value.schemaVersion !== DATABASE_VERSION || !Array.isArray(value.records)) {
		throw new Error(message('Dosya Mathematica Physica yedeği değil veya desteklenmeyen bir şema sürümü kullanıyor.', 'This is not a Mathematica Physica backup or it uses an unsupported schema version.'));
	}
	if (!value.records.every(validateRecord)) throw new Error(message('Yedekte geçersiz veya bozuk kayıt var; hiçbir kayıt içe aktarılmadı.', 'The backup contains an invalid record; nothing was imported.'));
	const records = value.records as ReadingRecord[];
	const database = await openReadingStore();
	let imported = 0;
	let keptLocal = 0;
	try {
		await new Promise<void>((resolve, reject) => {
			const transaction = database.transaction(STORE_NAME, 'readwrite');
			const store = transaction.objectStore(STORE_NAME);
			let index = 0;
			transaction.oncomplete = () => resolve();
			transaction.onabort = transaction.onerror = () => reject(transaction.error ?? new Error(message('Yedek birleştirilirken işlem tamamlanamadı.', 'The backup merge could not be completed.')));
			const mergeNext = () => {
				if (index >= records.length) return;
				const record = records[index++];
				const request = store.get(record.key);
				request.onsuccess = () => {
					const existing = request.result as ReadingRecord | undefined;
					if (existing && recordTimestamp(existing) >= recordTimestamp(record)) keptLocal += 1;
					else { store.put(record); imported += 1; }
					mergeNext();
				};
				request.onerror = () => transaction.abort();
			};
			mergeNext();
		});
	} finally {
		database.close();
	}
	return { imported, keptLocal };
}
