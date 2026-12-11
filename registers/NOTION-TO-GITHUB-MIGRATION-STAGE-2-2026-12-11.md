# Notion-to-GitHub Migration — Stage 2 Source Recovery Record

**Date:** 11 December 2026  
**Repository:** `obedokinyi168-lgtm/code2-unified-intelligence-workbench-and-set`  
**Branch:** `feature/matrix1-content-automation-foundation`  
**Production main:** untouched

## 1. CODE 002 Version 8.0 recovered

A dedicated Notion scholarly-source record was located for **CODE 2 Version 8.0 — Advanced AI, Emerging Technology and Space-Signal Analysis**. It identifies a 68-page DOCX dated 3 December 2026, with Library file ID `libfile_f676b2dd31588191be7fd8c4355d1d9e`.

The original DOCX was retrieved from the Library and materialized for verification:
- Filename: `Code_2_Version_8_0_Advanced_AI_Space_Signal_Analysis.docx`
- Size: 122,171 bytes
- SHA-256: `43f775a9a2ab20f60855f0b58abde91822e2102782aa539e36829f2981509c4f`
- Three separate Library file IDs were located for this same named document; all three materialized binaries produced the same SHA-256. They are byte-identical copies, not three distinct versions. Preserve their Library identities for provenance and reconcile the duplicate records under OBE procedure.

A searchable Markdown derivative was committed to:
`codes/code-002/CODE-002-V8.0-EXTRACTED-SOURCE-TEXT.md`

GitHub commit: `34dd0d7f2d4c00aaa0b0b956d00b676f3949c93b`  
GitHub blob SHA: `2c63d2bf695ced29ebb1915daa3e249d527effd0`  
The file was fetched back from the branch after commit; the returned content length was 211,610 characters and checks confirmed the presence of the final page marker and Section 118.

**Important status:** The original DOCX binary remains in the Library; it has not been uploaded to GitHub. The Markdown is an extracted searchable derivative, not a replacement for the original. It may not preserve all page layout, tables, diagrams, equations or images. The source itself says Version 8.0 is a working release, not institutionally approved or implemented. Its framework-separation statement keeps CODE 002 independent from CODE 001. The source appraisal record also notes incomplete examination and an attribution conflict concerning Sections 1–52; this migration does not resolve those issues.

## 2. OBE register findings from the current inventory

The OBE Master PDF and Editable Word Document Register was located and queried. Relevant entries confirm:
- **OBEDOC-224 — CGN 402 Worldwide Comparative Curriculum V3.0 PDF:** REGISTERED, but archival status is Pending storage; no Library file ID or controlled path is recorded. The register includes a SHA-256, but no binary was present in the record.
- **OBEDOC-225 — CGN 402 Topic One All-Codes and Plugin Implementation Dossier V1.0 PDF:** REGISTERED, but the audit note says the binary attachment and OBE controlled storage were not completed.
- **OBEDOC-226 and OBEDOC-227 — CGN 402 Topic One CONTENT RUN 001 PDF and editable DOCX:** both DRAFT and Pending storage; the audit notes say the binaries were not stored in controlled OBE storage.
- The register also contains earlier records with verified Library paths and other records whose OBE custody is still pending. A Library location alone is not equivalent to OBE archive verification.

These states have not been changed. No binary custody, checksum match or retrieval test is claimed for the above pending items.

## 3. Source-recovery results and unresolved areas

Targeted Notion searches were run for CODE 001 Version 6 / Release 0.5 and addenda, CODE 005, CODE 006, Framework B, Framework C, JOSE Constitution V1.0, OBE Constitution V1.0 and custody policy.

Search results did not establish authenticated primary instruments for CODE 005, CODE 006, Framework C, or the original JOSE and OBE constitutions. Search results for Framework B were mostly CODE 002 material and the master operating register; Framework B's own charter/specification still needs a distinct source record. CODE 001 Version 6 / Release 0.5 primary source and addendum were not recovered by this search pass.

Do not create replacement founding instruments or infer their approval from search snippets. Keep each system/framework identity and status separate.

## 4. Integrity and migration controls

- Notion source pages were read only; no Notion page was modified or deleted.
- The GitHub work remains on the named feature branch. Do not merge to `main` without explicit approval.
- No PDF or DOCX binary was uploaded to GitHub in this stage.
- Do not change OBE archival status to “OBE archive verified” until the actual binary is placed in the authorised controlled store, checksum is checked, path and custody record are registered, and a retrieval test succeeds.
- Check licensing, copyright, repository size and Git LFS/object-storage policy before copying third-party or large binaries.
- Preserve original source metadata, Library file IDs, Notion page URLs, lifecycle state, and extraction limitations.

## 5. Next actions

1. Recover CODE 001 Version 6 / Release 0.5 and its addenda from primary source files.
2. Locate separate Framework B and Framework C founding/specification documents.
3. Recover authenticated JOSE and OBE Constitution V1.0 instruments and OBE custody controls.
4. Reconcile the three byte-identical CODE 002 Version 8.0 Library entries with OBE duplicate/version groups; retain one canonical binary identity without deleting source records.
5. Inventory and recover pending CGN 402 binaries, then complete checksum, controlled storage and retrieval tests.
6. Decide an approved binary-storage method for GitHub (ordinary Git only within repository limits; otherwise Git LFS or approved object storage) before bulk binary transfer.
