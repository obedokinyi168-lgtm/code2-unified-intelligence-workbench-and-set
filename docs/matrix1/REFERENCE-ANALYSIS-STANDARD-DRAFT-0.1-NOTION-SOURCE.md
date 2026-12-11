<!-- Source: https://app.notion.com/p/4319787b2ac68197aecedc8b0a4ce407?pvs=204 -->
<!-- Notion ID: 4319787b-2ac6-8197-aece-dc8b0a4ce407 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# MATRIX 1 Reference Analysis Standard — Draft 0.1 (Editable DOCX Master)

> Source-preserving Markdown migration from Notion. Status and authority are unchanged. Check the original page for attachments or omitted blocks.

Here is the result of "fetch" for the Page with URL https://app.notion.com/p/4319787b2ac68197aecedc8b0a4ce407 as of 2026-12-09T18:42:43.241Z:
<page url="https://app.notion.com/p/4319787b2ac68197aecedc8b0a4ce407">
<ancestor-path>
<parent-data-source url="collection://42f9787b-2ac6-811f-9921-000b41b2552d" name="OBE — Master PDF and Editable Word Document Register"/>
<ancestor-2-database url="https://app.notion.com/p/42f9787b2ac681978646dc5b88d73339" title="OBE — Master PDF and Editable Word Document Register"/>
</ancestor-path>
<properties>
{"Archival Status":"Library location verified; OBE control pending","Audit Notes":"Document ID M1-RA-STD-001; Draft 0.1. Editable DOCX master generated 9 December 2026. Library upload succeeded and final path verified by subsequent Library listing. OBE register entry created; archival status remains OBE control pending until custodian review. MATRIX 1 shared capability draft; not adopted. Originating-system classification is provisional because the current OBE register options do not include MATRIX 1.","Document ID":"OBEDOC-220","Duplicate or Version Group":"","File Format":"Word DOCX","Library File ID":"libfile\\_bdfce7cd6ca8819194f387bfd6354892","Library Path":"/MATRIX 1/Reference Analysis/MATRIX1\\_Reference\\_Analysis\\_Standard\\_Draft\\_0\\_1.docx","Lifecycle Status":"DRAFT","Name":"MATRIX 1 Reference Analysis Standard — Draft 0.1 (Editable DOCX Master)","Originating System":"Unassigned / provisional","Project or Subject":"MATRIX 1 — Reference Analysis capability","date:Created Date:is_datetime":0,"date:Created Date:start":"2026-12-09","url":"https://app.notion.com/p/4319787b2ac68197aecedc8b0a4ce407"}
</properties>
<iconMetadata>null</iconMetadata>
<blank-page>This page is blank and has no content.</blank-page>
</page>

<parent-data-source-schema url="collection://42f9787b-2ac6-811f-9921-000b41b2552d">
The SQLite table definition for this page's parent data source. Use these column names and option values to set this page's properties, create sibling pages, or query the data source.
Rows mode can also query it: it takes structured filters and sorts, returns up to 100 rows, and keeps mentions, links, and formatting in property values.
These columns are read-only, so don't set them: "Document ID".
<sqlite-table>
CREATE TABLE IF NOT EXISTS "collection://42f9787b-2ac6-811f-9921-000b41b2552d" (
	url TEXT UNIQUE,
	createdTime TEXT, -- ISO-8601 datetime string, automatically set. This is the canonical time for when the page was created.
	"Originating System" TEXT, -- one of ["CODE 001", "CODE 002", "JOSE", "OBE", "CODE 4", "CODE 5", "CODE 6", "Unassigned / provisional"]
	"Duplicate or Version Group" TEXT,
	"Library Path" TEXT,
	"Archival Status" TEXT, -- one of ["Library location verified; OBE control pending", "OBE archive verified", "Pending storage", "Missing", "Duplicate/version review"]
	"Lifecycle Status" TEXT, -- one of ["INITIATED", "DRAFT", "UNDER DEVELOPMENT", "UNDER REVIEW", "UNDER REVISION", "VERIFIED", "APPROVED", "FINAL", "REGISTERED", "ARCHIVED", "SUPERSEDED", "WITHDRAWN"]
	"Project or Subject" TEXT,
	"File Format" TEXT, -- one of ["PDF", "Word DOCX", "Word DOC"]
	"Library File ID" TEXT,
	"Document ID" INTEGER,
	"date:Created Date:start" TEXT, -- ISO-8601 date or datetime string. Use the expanded property (date:<column_name>:start) to set this value.
	"date:Created Date:end" TEXT, -- ISO-8601 date or datetime string, can be empty. Must be NULL if the date is a single date, and must be present if the date is a range. Use the expanded property (date:<column_name>:end) to set this value.
	"date:Created Date:is_datetime" INTEGER, -- 1 if the date is a datetime, 0 if it is a date, NULL defaults to 0. Use the expanded property (date:<column_name>:is_datetime) to set this value.
	"Audit Notes" TEXT,
	"Name" TEXT
)
</sqlite-table>
</parent-data-source-schema>
