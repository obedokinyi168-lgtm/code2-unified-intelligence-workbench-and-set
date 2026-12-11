<!-- Source: https://app.notion.com/p/4329787b2ac6814594cdfaf89f9da811?pvs=204 -->
<!-- Notion ID: 4329787b-2ac6-8145-94cd-faf89f9da811 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# CODE 8 — Word Workspace and Existing Storage Integration Design v0.1

> Source-preserving Markdown migration from Notion. Status and authority are unchanged. Check the original page for attachments or omitted blocks.

## Status

Technical design record only. No Word editor has been installed, no application code has been deployed, and no files have been moved. This design preserves the user's existing storage rather than creating an unauthorised replacement archive.

## Required Word capabilities

### Editable document workspace

The CODE 8 application should provide:

- Open and edit existing .docx files.
- Create new .docx documents from structured research content.
- Preserve styles, headings, page numbering, tables, footnotes/endnotes, hyperlinks, images and reference formatting as far as the selected editor supports.
- Save a working copy, create version history and export a final .docx.
- Support track changes/comments where the selected editor and licence permit.
- Validate the saved file by reopening it and checking document structure.

A Word-compatible editing engine must be selected only after testing Android browser compatibility, DOCX fidelity, offline/online behaviour, deployment model, licence and total cost. No paid service or subscription is authorised by this design record.

### Document formulation pipeline

1. Research modules produce structured content with source IDs and claim IDs.
2. The document builder maps content to approved CODE 8 templates and styles.
3. Citations are generated from verified source records; missing bibliographic fields are flagged, not guessed.
4. The .docx is created as a working draft.
5. The editor opens the draft for human revision.
6. Save creates a new version and records author, timestamp, change summary and file checksum.
7. Finalisation changes the document status only after the authorised reviewer approves it.
8. Final PDF, if requested or required, is a derivative of the approved DOCX and is separately registered with OBE.

## Existing storage architecture

### Storage roles

- <b>Existing user storage:</b> remains the primary file location selected by the user. Its exact active path/provider must be confirmed before any write, move or sync operation.
- <b>OBE:</b> remains the controlled document-custody and preservation authority. CODE 8 owns its research content and approval decisions; OBE assigns/registers document identity and custody metadata under its rules.
- <b>Notion:</b> stores CODE 8 project metadata, research registers, source/claim records, workflow status and links. Notion is not assumed to be the sole binary archive.
- <b>CODE 8 application:</b> stores only authorised working copies, temporary processing artefacts and references to canonical stored files.

### Connection method

For Android local storage, implement a user-initiated Android Storage Access Framework file/folder picker. The user selects the existing CODE 8/MATRIX\_1 directory and grants access. The app must not scan the device or claim access before permission is granted. Persist only the minimum authorised folder permission supported by Android.

If the existing canonical location is a cloud provider instead, use that provider's authorised connector/API after the exact account and folder are selected. Do not create a new storage account or migrate existing files without explicit approval.

### File and custody controls

- Preserve original filenames and bytes when copying; calculate SHA-256 checksums for integrity.
- Never overwrite originals by default; use versioned working copies.
- Store canonical URI/path, provider, folder ID where applicable, checksum, file size, MIME type, created/modified times and last successful retrieval time.
- Apply least-privilege access, encryption in transit and at rest where supported, audit logging and recoverable deletion controls.
- OBE accession is not complete until the authorised upload/move succeeds, the final path is listed, and a later retrieval succeeds.
- A Notion link or a local checksum alone is not proof of OBE accession or persistent storage.

## Integration sequence

1. Confirm the canonical existing storage provider and exact target folder.
2. Build a read-only connection and list test; verify permissions and path.
3. Test retrieval of one user-selected non-sensitive sample file.
4. Test a versioned copy without modifying the original.
5. Validate checksum and reopen the copy.
6. Add OBE accession metadata and complete the OBE upload/move + final-path listing + retrieval proof.
7. Only then enable routine save/export operations.

## Decisions still required

- Exact canonical storage provider and folder to connect.
- Preferred editor engine after DOCX compatibility and cost comparison.
- Whether the app should support offline editing and conflict resolution.
- Who may approve CODE 8 final documents and request OBE accession.
- Whether CODE 8 may create PDFs by default or only on request.

## Current status

Notion is connected and already holds the CODE 8 control centre and four registers. The Word editor, DOCX generation module, Android storage permission bridge and live OBE accession workflow remain <b>not implemented</b>. No storage path has been selected or tested in this implementation run.

## 17. Android DOCX workspace implementation record — 10 December 2026

<b>Software package:</b> CODE 8 Word Workspace Android source v0.1.0<br /><b>Application namespace:</b> <code>org.matrix1.code8.wordworkspace</code><br /><b>Package status:</b> Native Android source project prepared. This is an application release label, not a CODE 8 framework or institutional version.

### Implemented in source

- Android Storage Access Framework folder selection using <code>ACTION_OPEN_DOCUMENT_TREE</code>.
- Validation that the selected folder is the existing <code>MATRIX_1</code> directory.
- Persistable folder URI permission request and restoration.
- Listing and navigation restricted to the selected directory tree.
- DOCX import with creation of a separate timestamped working copy.
- Basic editable DOCX draft generation using Office Open XML.
- Android editor hand-off to an installed DOCX editor.
- SHA-256 checksums and device-private activity log for creation/copy/editor-return checks.
- No broad shared-storage permission; no device-wide scan; no move, rename, delete or auto-folder creation workflow.

### Editor decision for this prototype

Collabora Office is the recommended first Android editor because its Android app supports local DOCX editing. The app hands the selected working-copy URI to the Android Office-app chooser; Microsoft Word may also be selected if installed. The CODE 8 app does not embed a commercial Office editor in this release. No paid subscription has been authorised.

### Verification completed in the build environment

- <code>DocxWriter.kt</code> compiled with the available Kotlin compiler.
- A sample DOCX was generated.
- ZIP integrity test passed.
- All six OOXML XML parts parsed successfully.
- The sample opened with the installed python-docx reader and exposed the expected title and paragraph structure.

These are DOCX-generator checks only. They do not verify Android compilation, device storage permission, Collabora/Word round-trip editing, or production readiness.

### Not yet implemented or tested

- APK build and signing.
- Installation on the user's TECNO Android device.
- User-granted MATRIX\_1 folder access and actual directory-listing/retrieval test.
- Editor installation and saved-file round-trip test on the phone.
- Notion metadata integration, Firecrawl adapter, cloud sync and OBE accession.
- Operational activation and formal acceptance.

The current execution environment has no Android SDK or Gradle build command, so it could not produce or install an APK. A source archive named <code>CODE8_WordWorkspace_Android_Source_v0_1.zip</code> has been prepared for Android Studio/native-app build.

### Activation gate

The application must not be marked active until it is built, installed, the user selects and grants the existing MATRIX\_1 folder, the folder listing is checked, and a DOCX working-copy edit/save/retrieval test succeeds on the actual phone. Original files and folder structure remain protected. OBE custody/accession remains a separate process.

References: [Android Storage Access Framework](https://developer.android.com/training/data-storage/shared/documents-files); [Collabora Office Android listing](https://play.google.com/store/apps/details?id=com.collabora.libreoffice); [ONLYOFFICE mobile integration note](https://api.onlyoffice.com/docs/docs-api/get-started/how-it-works/mobile-integration).
