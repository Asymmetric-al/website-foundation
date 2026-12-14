import { sql } from "@payloadcms/db-sqlite";
import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-sqlite";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // Step 1: Create localized tables with parent+locale unique indexes only.
  // Legacy status indexes on pages/_pages_v still exist until Step 4.
  await db.run(sql`CREATE TABLE \`pages_locales\` (
  	\`title\` text,
  	\`summary\` text,
  	\`illustration_alt\` text,
  	\`body\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`synced_english_hash\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );`);
  await db.run(
    sql`CREATE UNIQUE INDEX \`pages_locales_parent_id_locale_unique\` ON \`pages_locales\` (\`_parent_id\`, \`_locale\`);`
  );

  await db.run(sql`CREATE TABLE \`_pages_v_locales\` (
  	\`version_title\` text,
  	\`version_summary\` text,
  	\`version_illustration_alt\` text,
  	\`version_body\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version_synced_english_hash\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );`);
  await db.run(
    sql`CREATE UNIQUE INDEX \`_pages_v_locales_parent_id_locale_unique\` ON \`_pages_v_locales\` (\`_parent_id\`, \`_locale\`);`
  );

  // Step 2: Add non-localized source-hash and version published_locale columns.
  await db.run(sql`ALTER TABLE \`pages\` ADD \`english_source_hash\` text;`);
  await db.run(
    sql`ALTER TABLE \`_pages_v\` ADD \`version_english_source_hash\` text;`
  );
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`published_locale\` text;`);
  await db.run(
    sql`CREATE INDEX \`_pages_v_published_locale_idx\` ON \`_pages_v\` (\`published_locale\`);`
  );

  // Step 3: Preserve every existing English page and version row into the new locale tables.
  await db.run(sql`INSERT INTO \`pages_locales\` (
  	\`title\`,
  	\`summary\`,
  	\`illustration_alt\`,
  	\`body\`,
  	\`seo_title\`,
  	\`seo_description\`,
  	\`_status\`,
  	\`_locale\`,
  	\`_parent_id\`
  )
  SELECT
  	\`title\`,
  	\`summary\`,
  	\`illustration_alt\`,
  	\`body\`,
  	\`seo_title\`,
  	\`seo_description\`,
  	COALESCE(\`_status\`, 'draft'),
  	'en',
  	\`id\`
  FROM \`pages\`;`);

  await db.run(sql`INSERT INTO \`_pages_v_locales\` (
  	\`version_title\`,
  	\`version_summary\`,
  	\`version_illustration_alt\`,
  	\`version_body\`,
  	\`version_seo_title\`,
  	\`version_seo_description\`,
  	\`version__status\`,
  	\`_locale\`,
  	\`_parent_id\`
  )
  SELECT
  	\`version_title\`,
  	\`version_summary\`,
  	\`version_illustration_alt\`,
  	\`version_body\`,
  	\`version_seo_title\`,
  	\`version_seo_description\`,
  	COALESCE(\`version__status\`, 'draft'),
  	'en',
  	\`id\`
  FROM \`_pages_v\`;`);

  await db.run(
    sql`UPDATE \`_pages_v\` SET \`published_locale\` = 'en' WHERE \`version__status\` = 'published';`
  );

  // Step 4: Drop legacy status indexes before dropping columns or creating localized status indexes.
  await db.run(sql`DROP INDEX \`pages__status_idx\`;`);
  await db.run(sql`DROP INDEX \`_pages_v_version_version__status_idx\`;`);

  // Step 5: Drop migrated localized columns while keeping slug, illustration, related_reading_id, and is_fixture.
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`title\`;`);
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`summary\`;`);
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`illustration_alt\`;`);
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`body\`;`);
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`seo_title\`;`);
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`seo_description\`;`);
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`_status\`;`);

  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_title\`;`);
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_summary\`;`);
  await db.run(
    sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_illustration_alt\`;`
  );
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_body\`;`);
  await db.run(
    sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_seo_title\`;`
  );
  await db.run(
    sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_seo_description\`;`
  );
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version__status\`;`);

  // Step 6: Create localized status indexes matching Payload 4 Drizzle schema.
  await db.run(
    sql`CREATE INDEX \`pages__status_idx\` ON \`pages_locales\` (\`_status\`, \`_locale\`);`
  );
  await db.run(
    sql`CREATE INDEX \`_pages_v_version_version__status_idx\` ON \`_pages_v_locales\` (\`version__status\`, \`_locale\`);`
  );
}

/**
 * Restores the single-locale English ('en') schema and data only.
 * Full recovery of post-migration multilingual rows requires restoring a verified
 * snapshot via `bun run cms:backup restore --in <backupPath>`.
 */
export async function down({ db }: MigrateDownArgs): Promise<void> {
  // Step 1: Re-add single-locale columns to pages and _pages_v.
  await db.run(sql`ALTER TABLE \`pages\` ADD \`title\` text;`);
  await db.run(sql`ALTER TABLE \`pages\` ADD \`summary\` text;`);
  await db.run(sql`ALTER TABLE \`pages\` ADD \`illustration_alt\` text;`);
  await db.run(sql`ALTER TABLE \`pages\` ADD \`body\` text;`);
  await db.run(sql`ALTER TABLE \`pages\` ADD \`seo_title\` text;`);
  await db.run(sql`ALTER TABLE \`pages\` ADD \`seo_description\` text;`);
  await db.run(sql`ALTER TABLE \`pages\` ADD \`_status\` text DEFAULT 'draft';`);

  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_title\` text;`);
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_summary\` text;`);
  await db.run(
    sql`ALTER TABLE \`_pages_v\` ADD \`version_illustration_alt\` text;`
  );
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_body\` text;`);
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_seo_title\` text;`);
  await db.run(
    sql`ALTER TABLE \`_pages_v\` ADD \`version_seo_description\` text;`
  );
  await db.run(
    sql`ALTER TABLE \`_pages_v\` ADD \`version__status\` text DEFAULT 'draft';`
  );

  // Step 2: Copy English ('en') content back before dropping locale tables.
  await db.run(sql`UPDATE \`pages\`
  SET (
  	\`title\`,
  	\`summary\`,
  	\`illustration_alt\`,
  	\`body\`,
  	\`seo_title\`,
  	\`seo_description\`,
  	\`_status\`
  ) = (
  	SELECT
  		\`title\`,
  		\`summary\`,
  		\`illustration_alt\`,
  		\`body\`,
  		\`seo_title\`,
  		\`seo_description\`,
  		COALESCE(\`_status\`, 'draft')
  	FROM \`pages_locales\`
  	WHERE \`_parent_id\` = \`pages\`.\`id\` AND \`_locale\` = 'en'
  )
  WHERE EXISTS (
  	SELECT 1
  	FROM \`pages_locales\`
  	WHERE \`_parent_id\` = \`pages\`.\`id\` AND \`_locale\` = 'en'
  );`);

  await db.run(sql`UPDATE \`_pages_v\`
  SET (
  	\`version_title\`,
  	\`version_summary\`,
  	\`version_illustration_alt\`,
  	\`version_body\`,
  	\`version_seo_title\`,
  	\`version_seo_description\`,
  	\`version__status\`
  ) = (
  	SELECT
  		\`version_title\`,
  		\`version_summary\`,
  		\`version_illustration_alt\`,
  		\`version_body\`,
  		\`version_seo_title\`,
  		\`version_seo_description\`,
  		COALESCE(\`version__status\`, 'draft')
  	FROM \`_pages_v_locales\`
  	WHERE \`_parent_id\` = \`_pages_v\`.\`id\` AND \`_locale\` = 'en'
  )
  WHERE EXISTS (
  	SELECT 1
  	FROM \`_pages_v_locales\`
  	WHERE \`_parent_id\` = \`_pages_v\`.\`id\` AND \`_locale\` = 'en'
  );`);

  // Step 3: Drop localized tables and published_locale index.
  await db.run(sql`DROP TABLE \`pages_locales\`;`);
  await db.run(sql`DROP TABLE \`_pages_v_locales\`;`);
  await db.run(sql`DROP INDEX \`_pages_v_published_locale_idx\`;`);

  // Step 4: Drop localization/freshness columns added in up().
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`english_source_hash\`;`);
  await db.run(
    sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_english_source_hash\`;`
  );
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`published_locale\`;`);

  // Step 5: Recreate legacy single-locale status indexes.
  await db.run(sql`CREATE INDEX \`pages__status_idx\` ON \`pages\` (\`_status\`);`);
  await db.run(
    sql`CREATE INDEX \`_pages_v_version_version__status_idx\` ON \`_pages_v\` (\`version__status\`);`
  );
}
