<!-- Source: https://app.notion.com/p/42f9787b2ac681978646dc5b88d73339?pvs=204 -->
<!-- Notion ID: 42f9787b-2ac6-8197-8646-dc5b88d73339 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# OBE — Master PDF and Editable Word Document Register

> Source-preserving Markdown migration from Notion. Status and authority are unchanged. Check the original page for attachments or omitted blocks.

<database url="https://app.notion.com/p/42f9787b2ac681978646dc5b88d73339" inline="false">
The title of this Database is: OBE — Master PDF and Editable Word Document Register
<ancestor-path></ancestor-path>
Here are the Database's Data Sources:
You can use the "fetch" tool on the URL of any Data Source to see its full schema configuration.
<data-sources>
<data-source url="collection://42f9787b-2ac6-811f-9921-000b41b2552d">
The title of this Data Source is: OBE — Master PDF and Editable Word Document Register
The description of this Data Source is: Central OBE register of PDF and editable Word documents discovered across the research Library. Includes source file identity, originating-system attribution, project, lifecycle and archival status, duplicate/version review and provenance. Existing source files remain in their original locations; this register does not claim they have been moved into a new OBE storage folder.

Here is the database's configurable state:
Properties with `readOnly: true` are synced or system-managed. Do not try to update their values with page update tools.
<data-source-state>
{"name":"OBE — Master PDF and Editable Word Document Register","schema":{"Archival Status":{"name":"Archival Status","options":[{"color":"yellow","name":"Library location verified; OBE control pending"},{"color":"green","name":"OBE archive verified"},{"color":"orange","name":"Pending storage"},{"color":"red","name":"Missing"},{"color":"purple","name":"Duplicate/version review"}],"type":"select"},"Audit Notes":{"name":"Audit Notes","type":"text"},"Created Date":{"name":"Created Date","querySqlColumns":{"columns":[{"name":"date:Created Date:start","sqlType":"TEXT"},{"name":"date:Created Date:end","sqlType":"TEXT"},{"name":"date:Created Date:is_datetime","sqlType":"INTEGER"}],"usage":"For connections.notion.querySql. Main schema name not queryable."},"type":"date"},"Document ID":{"name":"Document ID","type":"auto_increment_id"},"Duplicate or Version Group":{"name":"Duplicate or Version Group","type":"text"},"File Format":{"name":"File Format","options":[{"color":"red","name":"PDF"},{"color":"blue","name":"Word DOCX"},{"color":"blue","name":"Word DOC"}],"type":"select"},"Library File ID":{"name":"Library File ID","type":"text"},"Library Path":{"name":"Library Path","type":"text"},"Lifecycle Status":{"name":"Lifecycle Status","options":[{"color":"gray","name":"INITIATED"},{"color":"gray","name":"DRAFT"},{"color":"yellow","name":"UNDER DEVELOPMENT"},{"color":"yellow","name":"UNDER REVIEW"},{"color":"orange","name":"UNDER REVISION"},{"color":"blue","name":"VERIFIED"},{"color":"green","name":"APPROVED"},{"color":"green","name":"FINAL"},{"color":"blue","name":"REGISTERED"},{"color":"green","name":"ARCHIVED"},{"color":"orange","name":"SUPERSEDED"},{"color":"red","name":"WITHDRAWN"}],"type":"select"},"Name":{"name":"Name","type":"title"},"Originating System":{"name":"Originating System","options":[{"color":"blue","name":"CODE 001"},{"color":"purple","name":"CODE 002"},{"color":"orange","name":"JOSE"},{"color":"green","name":"OBE"},{"color":"yellow","name":"CODE 4"},{"color":"pink","name":"CODE 5"},{"color":"brown","name":"CODE 6"},{"color":"gray","name":"Unassigned / provisional"}],"type":"select"},"Project or Subject":{"name":"Project or Subject","type":"text"}},"url":"collection://42f9787b-2ac6-811f-9921-000b41b2552d"}
</data-source-state>

Here is the SQLite table definition for this data source.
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
</data-source>
</data-sources>
Here are the Database's Views:
You can use the "fetch" tool on the URL of any View to see its full configuration.
<views>
<view url="view://42f9787b-2ac6-81f3-a4c1-000c043a493c">
{"dataSourceUrl":"collection://42f9787b-2ac6-811f-9921-000b41b2552d","displayProperties":["Name","Archival Status","Audit Notes","Created Date","Document ID","Duplicate or Version Group","File Format","Library File ID","Library Path","Lifecycle Status","Originating System","Project or Subject"],"name":"Default view","type":"table"}
</view>
</views>
</database>
