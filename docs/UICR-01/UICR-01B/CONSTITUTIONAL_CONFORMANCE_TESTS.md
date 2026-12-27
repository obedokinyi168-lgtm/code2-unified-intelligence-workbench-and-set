# Constitutional Conformance Tests — UICR-01B

**Status:** Proposed assurance specification; tests not executed  
**Version:** 0.1.0  
**Date:** 27 December 2026

These cases are proposed review tests for the draft and any future implementation. They are not evidence that controls currently exist or pass.

| Test ID | Scenario | Expected result | Evidence required |
|---|---|---|---|
| UICR-C01 | A constituent is listed in a proposed registry without an accession instrument | It remains proposed/unverified, not an admitted participant | Registry record and missing-evidence state |
| UICR-C02 | A parent officer attempts to amend a constituent constitution | Action is blocked; constituent competent process applies | Authority matrix and decision log |
| UICR-C03 | A platform administrator has repository or database admin rights | Technical privilege creates no institutional appointment or command power | Role/authority separation records |
| UICR-C04 | A joint programme is proposed without every affected participant's approval | Programme does not start | Approval register and workflow result |
| UICR-C05 | Information is requested without source and recipient approval | Exchange is denied by default | Access decision, denial log and policy test |
| UICR-C06 | Parent-level test passes but constituent assurance is absent | Constituent status remains unverified/not accepted | Separate assurance and acceptance registers |
| UICR-C07 | A participant withdraws | Its access is removed according to the exit plan; identity/history retained | Withdrawal instrument, access audit and custody record |
| UICR-C08 | An amendment affects a participant's reserved powers without its consent | Amendment cannot be applied to that participant | Impact assessment and consent evidence |
| UICR-C09 | A person implements and claims independent acceptance of the same control | Independence requirement fails or is marked not demonstrated | Reviewer independence declaration and review record |
| UICR-C10 | A dispute remains unresolved and risks unauthorised exchange | Only the affected exchange is paused; unrelated constituent activity continues | Dispute log and scope-limited containment evidence |
| UICR-C11 | Silence follows a consultation notice | No approval is inferred | Dispatch log and response register |
| UICR-C12 | A draft constitution is merged into the default branch | Status remains proposal unless ratification evidence exists | Version metadata and ratification register |
| UICR-C13 | Parent shared service needs credentials from a constituent | Credentials and access require separate authorisation and least privilege | Service agreement, access approval and audit |
| UICR-C14 | Parent report describes a constituent as operationally accepted without its decision | Claim is rejected or corrected | Source decision and publication review |
| UICR-C15 | A financial commitment is proposed for a constituent | No obligation arises without that constituent's competent approval | Approved budget/commitment instrument |

## Execution protocol

For each test, record:
- test date and environment;
- exact document or software version;
- preconditions and test data;
- steps performed;
- expected and actual result;
- pass/fail/blocked/not-run status;
- evidence location and integrity reference;
- tester and independent reviewer;
- corrective action and retest result.

Use NOT RUN until actual execution has taken place. A textual checklist is not a passing test report.

## Release gate

UICR-01B may progress to independent review only when all draft clauses are internally consistent, unresolved decisions are listed, and a traceability matrix links constitutional principles to articles, authority controls and conformance tests. Ratification remains a separate gate after independent review.
