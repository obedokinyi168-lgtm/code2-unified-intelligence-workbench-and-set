<!-- Source: https://app.notion.com/p/4339787b2ac68138bd43c839f5f54fa6?pvs=204 -->
<!-- Notion ID: 4339787b-2ac6-8138-bd43-c839f5f54fa6 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# CODE 7 — Research Pipeline and Automation Control Procedure — v0.1

> Source-preserving Markdown migration from Notion. Status and authority are unchanged. Check the original page for attachments or omitted blocks.

<b>Status:</b> Working operational procedure for a controlled pilot; automation itself is not yet fully deployed.

## Purpose and system boundary

This procedure defines the source-to-synthesis workflow for MATRIX 1 Centre for Research Synthesis and Scholarly Development (CRSSD), system identifier CODE 7. CODE 7 supports cross-code research without taking ownership of another code's mandate, source archive, approval authority or findings. Use only source material available under the originating system's authority and permitted access conditions.

## Controlled research lifecycle

1. <b>Project intake and authority.</b> Record project title, research question, output, originating code, owner, jurisdiction, purpose, sensitivity, ethics/rights requirements and scope. Identify the originating system and current framework/version. Route relevant codes without merging their registers.
2. <b>Research protocol.</b> Define objectives, inclusion/exclusion criteria, date limits, geographic scope, source hierarchy, method, reviewer, data plan and deliverables. Record protocol version.
3. <b>Source discovery.</b> Search official issuers, publishers, journals, university repositories, libraries, scholarly databases, standards bodies and open datasets. Log query, search date, venue, exact URL and result count where available. Firecrawl is preferred when available; record outages and use lawful alternatives.
4. <b>Bibliographic identity and deduplication.</b> Verify title, authors/issuing body, date, publisher/journal, volume/issue, DOI/identifier, version and correction/retraction status. Preserve duplicate records until identity/version is reconciled. Never merge editions silently.
5. <b>Access and rights.</b> Record Open full text, Institutionally accessible, Abstract only, Metadata only, Paywalled, Restricted, Broken link or Not located. Respect copyright, privacy and database terms. Do not bypass authentication. A citation or link is not a retrieved work.
6. <b>Reading state.</b> Record Metadata checked, Abstract examined, Partial text examined, Full text retrieved or Full text examined. State exact pages, chapters, sections, tables, figures or web scope inspected. Do not mark a work fully examined unless the full document or explicitly bounded relevant scope was read.
7. <b>Evidence extraction.</b> Capture research question, theoretical frame, context/sample, design, data, measurement, analytic method, findings, exact claim, page/section locator, limitations, counterevidence, uncertainty and relevance. Keep machine-extracted output provisional until checked against source.
8. <b>Critical appraisal.</b> Assess authority, directness, currency, methodological quality, transparency, reproducibility, bias, transferability and source consistency. Separate author findings from analyst interpretation.
9. <b>Synthesis and gap analysis.</b> Compare findings; identify agreement, contradiction, theory disputes, methodological weaknesses, neglected populations/regions, dataset gaps and open questions. Map conclusions to supporting and contradictory sources. CODE 7 synthesis does not overrule originating-system approval or ownership.
10. <b>JOSE verification and quality review.</b> Route material factual claims and source disputes to JOSE under its own authorised procedures. Record verification, evidence chain, independent review and corrections.
11. <b>Output and release.</b> Draft the report, literature review, annotated bibliography, evidence matrix or handbook. Check citations, locators, claims, method, bias, limitations and version. Label draft/review/approved/final accurately.
12. <b>OBE handover and closure.</b> Prepare manifest: title, originating system, document type, author/compiler, date, version, status, format, checksum, version family, access class, locators, retention and destination. Transfer to OBE for its registration, controlled storage, receipt and retrieval test. Do not claim accession until OBE records it. Close only when evidence, reviews and archive receipt exist.

## Automation stages and execution boundary

Intended automation jobs: intake validation; source-search capture; URL/DOI resolution; duplicate/version detection; lawful full-text retrieval; PDF/DOCX parsing; page-level extraction; claim-evidence linking; quality checks; DOCX/PDF production; OBE manifest; archival receipt/retrieval; retry queue and audit logging.

<b>Current state (11 December 2026):</b> the two Notion registers exist and support manual/assisted workflow. Firecrawl currently reports 0 remaining credits. The wider BOT PROGRAM baseline reports agent execution disabled, no active role assignments and no complete ingestion-to-OBE workflow. The automated stages above are the working design, not a claim of production execution. Manual/assisted processing is available within access and review limits.

## Minimum quality gates

- No unsupported bibliographic details or fabricated citations.
- No metadata/abstract-only source labelled full-text read.
- No page-specific citation without a locator.
- No claim accepted only because it appears in a search result or generated summary.
- No merging of independent codes, versions, datasets or duplicate sources without an auditable decision.
- No access-control bypass or unapproved source transfer.
- No OBE completion claim without accession, storage, integrity and retrieval evidence.
- Every blocked action remains open with reason and next acceptance evidence.

## Review and change control

This is v0.1. Review is required by the appointed CODE 7 research lead, JOSE evidence authority, OBE records custodian, technical platform owner and authorised MATRIX 1 approving authority before production release. Log amendments with change IDs and retain prior versions.
