<!-- Source: https://app.notion.com/p/42f9787b2ac681f6ba5ada31b6740a79?pvs=204 -->
<!-- Notion ID: 42f9787b-2ac6-81f6-ba5a-da31b6740a79 -->
<!-- Verification: not supplied -->
<!-- Last edited: not supplied -->

# CODE 4 — Implementation Execution Record — 7 December 2026

> Source-preserving Markdown migration from Notion. Status and authority are unchanged. Check the original page for attachments or omitted blocks.

<b>Execution date:</b> 7 December 2026<br /><b>Implementation target:</b> CODE 4 Version 1.2 methodology controls<br /><b>Environment:</b> Connected Notion workspace<br /><b>System boundary:</b> Standalone CODE 4

## 1. Work executed

- Created the standalone CODE 4 Operational Control Centre as a private workspace draft.
- Created seven inline operational databases under the control centre.
- Configured select/status fields, dates, URLs, confidence scoring fields, people fields and source-locator fields.
- Added relation fields connecting the registers.
- Added a cross-cutting governance/implementation category to the investigation register. This is a workflow category, not a thirteenth division.
- Created the active Version 1.2 implementation pilot.
- Created an overall implementation-readiness audit record.
- Created five individual acceptance-test records, all unassessed.
- Created a Standard Operating Procedure page.
- Verified the control-centre page, database schemas, relation fields, pilot record and audit record through readback.

## 2. Control-centre location

<mention url="https://app.notion.com/p/42f9787b2ac6812bb84bf6b2b4ef7303">CODE 4 — Operational Control Centre and Implementation Register</mention>

## 3. Register databases

| Register | Database page URL | Data source |
| --- | --- | --- |
| 01 Investigation Register | <mention url="https://app.notion.com/p/42f9787b2ac68174a27cce996427da67" type="database">01 — CODE 4 Investigation Register</mention> | <mention url="collection://42f9787b-2ac6-8144-86f3-000ba4c8a67c" /> |
| 02 Source and Full-Text Reading Register | <mention url="https://app.notion.com/p/42f9787b2ac681a4acdae3fc788d9f68" type="database">02 — CODE 4 Source and Full-Text Reading Register</mention> | <mention url="collection://42f9787b-2ac6-8115-9a61-000bd8df0f62" /> |
| 03 Evidence and Claim Register | <mention url="https://app.notion.com/p/42f9787b2ac68112a3dcd93f0e8c3099" type="database">03 — CODE 4 Evidence and Claim Register</mention> | <mention url="collection://42f9787b-2ac6-812e-a8bb-000bc2f4749d" /> |
| 04 Institutional and Academic Programme Register | <mention url="https://app.notion.com/p/42f9787b2ac6816695afe081945857c0" type="database">04 — CODE 4 Institutional and Academic Programme Register</mention> | <mention url="collection://42f9787b-2ac6-81a0-895d-000b83011ac0" /> |
| 05 Unit-Code and Exact Unit-Title Verification Register | <mention url="https://app.notion.com/p/42f9787b2ac68188aae5d670f963e71e" type="database">05 — CODE 4 Unit-Code and Exact Unit-Title Verification Register</mention> | <mention url="collection://42f9787b-2ac6-8191-bd28-000b4f2c9fa0" /> |
| 06 Discrepancy and Change Register | <mention url="https://app.notion.com/p/42f9787b2ac681d2b497f6a427e2f8fd" type="database">06 — CODE 4 Discrepancy and Change Register</mention> | <mention url="collection://42f9787b-2ac6-81fb-b520-000b313b33ac" /> |
| 07 Quality Audit and Corrective Action Register | <mention url="https://app.notion.com/p/42f9787b2ac6815bac16ea051c07db47" type="database">07 — CODE 4 Quality Audit and Corrective Action Register</mention> | <mention url="collection://42f9787b-2ac6-81f2-b971-000b72aa76ee" /> |

## 4. Register relationships implemented

- Source records → investigation.
- Claims → investigation and supporting source records.
- Institutional/programme records → investigation and source records.
- Unit records → investigation, institutional/programme record, approved curriculum source, repository source and past-paper source.
- Discrepancies → investigation, related claim, related unit and source records.
- Quality audits → investigation.

Relations are one-way from the working record to the owning/related record. Human-readable investigation IDs are retained in child registers to support export and cross-checking.

## 5. Pilot records

<b>Pilot investigation:</b> CODE 4 Version 1.2 Operationalisation and Acceptance Pilot<br /><b>Human-readable ID:</b> C4-2026-XG-GL-0001<br /><b>Record:</b> <mention url="https://app.notion.com/p/42f9787b2ac681079acecc21f3781142">CODE 4 Version 1.2 Operationalisation and Acceptance Pilot</mention><br /><b>Status:</b> Active<br /><b>Human investigator/reviewer:</b> Unassigned<br /><b>Test outcome:</b> A and D passed; B, C and E passed with actions. Independent review remains pending.

<b>Overall readiness audit:</b> <mention url="https://app.notion.com/p/42f9787b2ac681d9b44ad79f1a44e45f">Version 1.2 Implementation Readiness — Five Acceptance Tests</mention>

Five linked acceptance tests have been executed using real primary-source material:

- A — Institutional verification.
- B — Programme and curriculum verification.
- C — Exact unit-code and title verification.
- D — Full-text reading and data extraction.
- E — International academic comparison.

All five tests remain unassessed until real evidence is entered and reviewed.

## 6. Verification performed

- Control-centre page fetched and content read back.
- Seven data-source schemas fetched.
- Relation columns fetched and confirmed in the six linked working registers.
- Pilot record fetched.
- Overall implementation-readiness audit record fetched.
- Acceptance-test creation responses confirmed the five records and their relation to the pilot.

## 7. Boundaries and outstanding work

This execution creates a functioning Notion-based register system and workflow. It does <b>not</b> yet prove that every CODE 4 investigation procedure has passed real-world acceptance testing.

Outstanding:

1. Formal adoption of Version 1.2 by the authorised CODE 4 governance authority.
2. Assign authorised investigators, reviewers and archive responsibilities.
3. Execute tests A–E using actual university, regulator, repository and scholarly sources.
4. Correct any defects revealed by testing.
5. Migrate eligible historical CODE 4 records only after provenance and independence review.
6. Populate national and regional registers using verified evidence.
7. Audit and certify operational readiness.
8. Implement Version 1.3 technical reference processing and extraction controls.

No mixed-system material has been imported into the standalone CODE 4 registers by this implementation action.

## 8. Workflow views added

Seven database workflow boards were created and returned successfully by the Notion service:

- Workflow Board — Investigations ([https://app.notion.com/p/42f9787b2ac681fc92f8000cf403fdc8](https://app.notion.com/p/42f9787b2ac681fc92f8000cf403fdc8)).
- Reading Pipeline — Sources ([https://app.notion.com/p/42f9787b2ac6812387fe000c14d60cd7](https://app.notion.com/p/42f9787b2ac6812387fe000c14d60cd7)).
- Verification Board — Claims ([https://app.notion.com/p/42f9787b2ac6815f9788000c3e7642a1](https://app.notion.com/p/42f9787b2ac6815f9788000c3e7642a1)).
- Institution and Programme Board ([https://app.notion.com/p/42f9787b2ac6818aa8fb000c915d528e](https://app.notion.com/p/42f9787b2ac6818aa8fb000c915d528e)).
- Unit Verification Board ([https://app.notion.com/p/42f9787b2ac6819ab9e0000c5435c29a](https://app.notion.com/p/42f9787b2ac6819ab9e0000c5435c29a)).
- Issue Resolution Board ([https://app.notion.com/p/42f9787b2ac68171b510000c393ddfc4](https://app.notion.com/p/42f9787b2ac68171b510000c393ddfc4)).
- Audit and Corrective Action Board ([https://app.notion.com/p/42f9787b2ac68123b298000c1ee2b659](https://app.notion.com/p/42f9787b2ac68123b298000c1ee2b659)).

Each board groups records by its principal status or record type and includes quick filters. The boards contain no fabricated test outcomes.

## 9. Current implementation maturity

<b>Infrastructure established:</b> control-centre page, seven database schemas, cross-register relations, seven workflow boards, Standard Operating Procedure, pilot, overall audit and five acceptance-test records.

<b>Operational acceptance in progress:</b> tests A–E have been executed using real primary-source material: A and D passed; B, C and E passed with actions.

<b>Not certified:</b> formal Version 1.2 adoption, independent reviewer assignment and sign-off, historical migration, complete global institutional coverage, formal Version 1.2 adoption and autonomous scheduled source monitoring.
