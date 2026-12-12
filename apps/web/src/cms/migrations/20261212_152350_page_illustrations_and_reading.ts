import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`pages\` ADD \`illustration\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`illustration_alt\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`related_reading_id\` integer REFERENCES pages(id) ON DELETE SET NULL;`)
  await db.run(sql`CREATE INDEX \`pages_related_reading_idx\` ON \`pages\` (\`related_reading_id\`);`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_illustration\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_illustration_alt\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_related_reading_id\` integer REFERENCES pages(id) ON DELETE SET NULL;`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_related_reading_idx\` ON \`_pages_v\` (\`version_related_reading_id\`);`)
  // Supply the former slug-based artwork and cross-links once, only in new
  // columns. Keep saved copy, timestamps, publication state and history intact.
  await db.run(sql`UPDATE pages
    SET illustration = CASE slug WHEN 'about' THEN 'boudha' ELSE 'langtang' END,
        illustration_alt = CASE slug
          WHEN 'about' THEN 'Prayer flags fan out from the golden spire of Boudha stupa above Kathmandu rooftops.'
          ELSE 'A stone trail passes a white stupa beneath the snow peaks of Langtang Valley.'
        END,
        related_reading_id = (
          SELECT target.id FROM pages AS target
          WHERE target.slug = CASE pages.slug WHEN 'about' THEN 'travel-guide' ELSE 'about' END
            AND target.is_fixture = 0 AND target._status = 'published'
        )
    WHERE slug IN ('about', 'travel-guide') AND is_fixture = 0;`)
  await db.run(sql`UPDATE _pages_v
    SET (version_illustration, version_illustration_alt, version_related_reading_id) = (
      SELECT illustration, illustration_alt, related_reading_id FROM pages WHERE id = parent_id
    )
    WHERE latest = 1 AND version_is_fixture = 0 AND parent_id IN (
      SELECT id FROM pages WHERE slug IN ('about', 'travel-guide') AND is_fixture = 0
    );`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP INDEX _pages_v_version_version_related_reading_idx;`)
  await db.run(sql`ALTER TABLE _pages_v DROP COLUMN version_related_reading_id;`)
  await db.run(sql`ALTER TABLE _pages_v DROP COLUMN version_illustration_alt;`)
  await db.run(sql`ALTER TABLE _pages_v DROP COLUMN version_illustration;`)
  await db.run(sql`DROP INDEX pages_related_reading_idx;`)
  await db.run(sql`ALTER TABLE pages DROP COLUMN related_reading_id;`)
  await db.run(sql`ALTER TABLE pages DROP COLUMN illustration_alt;`)
  await db.run(sql`ALTER TABLE pages DROP COLUMN illustration;`)
}
