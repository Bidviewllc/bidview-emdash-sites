type Contact = { name: string; email: string; phone: string; extra: string; message: string };
type Statement = {
	bind(...values: string[]): Statement;
	run(): Promise<{ success: boolean; meta?: { changes?: number } }>;
};
type QuarantineDB = { prepare(sql: string): Statement };

// Keep suspected pitches out of both the normal lead list and notifications.
export async function quarantine(db: QuarantineDB | undefined, d: Contact, reason: string): Promise<boolean> {
	if (!db) return false;
	try {
		await db.prepare(
			`CREATE TABLE IF NOT EXISTS contact_quarantine (
				id TEXT PRIMARY KEY, name TEXT, email TEXT, phone TEXT,
				extra TEXT, message TEXT, created_at TEXT NOT NULL, reason TEXT NOT NULL
			)`
		).run();
		const result = await db.prepare(
			`INSERT INTO contact_quarantine (id, name, email, phone, extra, message, created_at, reason)
			 VALUES (?, ?, ?, ?, ?, ?, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), ?)`
		).bind(crypto.randomUUID(), d.name, d.email, d.phone, d.extra, d.message, reason).run();
		return result.success && result.meta?.changes === 1;
	} catch {
		return false;
	}
}
