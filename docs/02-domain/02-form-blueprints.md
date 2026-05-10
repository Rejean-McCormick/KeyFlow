# Form Blueprints

## 1. Purpose

A **KeyFlow Form Blueprint** is a declarative YAML or JSON document that tells KeyFlow what form to build.

It describes the intended form structure, reusable blocks, fields, translation keys, workflow statuses, validation requirements and publishing targets.

A Form Blueprint is **not executable code**.

It does not run scripts, call APIs, create database records directly or bypass KeyFlow validation. It is parsed, validated, previewed and converted into a draft by KeyFlow.

Core sentence:

> A Form Blueprint tells KeyFlow what to build without executing code.

---

## 2. Why Form Blueprints Exist

KeyFlow is designed around one core idea:

> One canonical form structure, many languages, many outputs.

Form Blueprints make this possible by separating the form intent from the final rendered form.

Instead of manually creating the same form in multiple tools and languages, a user or AI assistant can describe the form once. KeyFlow then validates the blueprint and generates the appropriate draft form from the same source.

A Form Blueprint can be used to create or update:

- a form definition;
- reusable blocks;
- fields;
- options;
- translation keys;
- workflow statuses;
- validation requirements;
- publishing targets;
- review requirements.

---

## 3. Design Principles

Form Blueprints follow these principles:

1. **Declarative, not executable**  
   Blueprints describe what should exist. They do not contain arbitrary code.

2. **Validated before use**  
   KeyFlow must validate every blueprint before creating or updating any draft.

3. **Draft by default**  
   Imported blueprints create draft content, never published content.

4. **Stable IDs**  
   Forms, blocks and fields must use stable machine-readable identifiers.

5. **Translation keys, not hardcoded multilingual copies**  
   Labels, help text, messages and options should use translation keys.

6. **Human validation for sensitive content**  
   AI-generated language, Indigenous-language content, cultural protocols and sensitive terms require human validation before publication.

7. **External tools are outputs**  
   Google Forms, PDFs and web renderers are publication targets, not the source of truth.

---

## 4. Blueprint Types

KeyFlow may support several blueprint types.

| Blueprint Type | Purpose |
|---|---|
| Form Blueprint | Defines a complete form. |
| Block Blueprint | Defines a reusable block of fields. |
| Workflow Blueprint | Defines statuses and transitions. |
| Lexicon Blueprint | Defines translation keys and draft translations. |
| Publishing Blueprint | Defines where and how a form should be published. |

This document focuses on **Form Blueprints**.

---

## 5. Supported Formats

KeyFlow should support:

```text
YAML
JSON
```

YAML is recommended for human and AI-assisted authoring because it is easier to read and edit.

JSON is recommended for API usage and machine-to-machine imports.

---

## 6. Minimal Blueprint Example

```yaml
blueprint_version: "1.0"
blueprint_type: "form"

form:
  id: "ADM-001"
  domain: "admissions"
  title_key: "form.ADM-001.title"
  description_key: "form.ADM-001.description"
  status: "draft"

languages:
  source: "fr"
  targets:
    - "en"

blocks:
  - id: "identity.basic"
    reuse_existing: true

  - id: "contact.main"
    reuse_existing: true

workflow:
  id: "WF-ADM-001"
  initial_status: "draft"
  statuses:
    - "draft"
    - "submitted"
    - "received"
    - "in_review"
    - "approved"
    - "refused"
    - "archived"

publishing:
  targets:
    - "web_form"
```

---

## 7. Full Blueprint Example

```yaml
blueprint_version: "1.0"
blueprint_type: "form"

metadata:
  generated_by: "chatgpt"
  generated_at: "2026-05-09"
  import_mode: "create_or_update_draft"
  requires_review: true

form:
  id: "ADM-001"
  domain: "admissions"
  owner: "admissions_office"
  title_key: "form.ADM-001.title"
  description_key: "form.ADM-001.description"
  status: "draft"
  confidentiality: "restricted"

languages:
  source: "fr"
  targets:
    - "en"
    - "innu"
    - "atikamekw"
    - "cri"

blocks:
  - id: "identity.basic"
    reuse_existing: true

  - id: "contact.main"
    reuse_existing: true

  - id: "language.profile"
    reuse_existing: true

  - id: "nation.community"
    reuse_existing: true
    sensitivity: "indigenous_identity"
    requires_validation:
      - "cultural_validator"

  - id: "admission.program_choice"
    create_if_missing: true
    title_key: "block.admission.program_choice.title"
    fields:
      - id: "requested_program"
        type: "select"
        required: true
        label_key: "field.requested_program.label"
        help_key: "field.requested_program.help"
        options:
          - key: "program.languages"
          - key: "program.education"
          - key: "program.governance"
          - key: "program.territory"
          - key: "program.social_work"

      - id: "requested_term"
        type: "select"
        required: true
        label_key: "field.requested_term.label"
        options:
          - key: "term.fall"
          - key: "term.winter"
          - key: "term.summer"

  - id: "documents.upload"
    reuse_existing: true

  - id: "consent.general"
    reuse_existing: true
    requires_validation:
      - "form_owner"

  - id: "review.submit"
    reuse_existing: true

workflow:
  id: "WF-ADM-001"
  initial_status: "draft"
  statuses:
    - "draft"
    - "submitted"
    - "received"
    - "incomplete"
    - "waiting_on_requester"
    - "in_review"
    - "in_validation"
    - "approved"
    - "refused"
    - "closed"
    - "archived"

publishing:
  targets:
    - "web_form"
    - "google_forms"
    - "pdf"

ai:
  generated_by: "chatgpt"
  content_status: "machine_generated"
  requires_human_validation: true
  notes:
    - "Indigenous-language translations must not be treated as validated."
    - "Sensitive fields require cultural and institutional review."
```

---

## 8. Top-Level Fields

| Field | Required | Description |
|---|---:|---|
| `blueprint_version` | Yes | Version of the blueprint format. |
| `blueprint_type` | Yes | Must be `form` for Form Blueprints. |
| `metadata` | No | Import metadata, generation source and review flags. |
| `form` | Yes | Main form metadata. |
| `languages` | No | Source and target languages. |
| `blocks` | Yes | Ordered list of blocks included in the form. |
| `workflow` | No | Workflow to attach to the form. |
| `publishing` | No | Publication targets to prepare. |
| `ai` | No | AI generation metadata and validation flags. |

---

## 9. Form Object

The `form` object defines the form identity.

```yaml
form:
  id: "ADM-001"
  domain: "admissions"
  owner: "admissions_office"
  title_key: "form.ADM-001.title"
  description_key: "form.ADM-001.description"
  status: "draft"
  confidentiality: "restricted"
```

### Required Fields

| Field | Description |
|---|---|
| `id` | Stable form identifier. |
| `domain` | Administrative or institutional domain. |
| `title_key` | Translation key for the form title. |
| `status` | Initial form status. Must usually be `draft`. |

### Recommended Fields

| Field | Description |
|---|---|
| `owner` | Unit or role responsible for the form. |
| `description_key` | Translation key for the form description. |
| `confidentiality` | Sensitivity level of the form. |

---

## 10. Language Object

The `languages` object defines the source language and target languages.

```yaml
languages:
  source: "fr"
  targets:
    - "en"
    - "innu"
    - "atikamekw"
    - "cri"
```

Rules:

- The source language is the language used to draft the form.
- Target languages define the languages to prepare.
- Target-language content may be missing at import time.
- Indigenous-language content must be marked for human validation unless already validated by an authorized validator.

---

## 11. Blocks

A block is a reusable group of fields.

A blueprint may reference existing blocks:

```yaml
blocks:
  - id: "identity.basic"
    reuse_existing: true
```

Or create new blocks:

```yaml
blocks:
  - id: "admission.program_choice"
    create_if_missing: true
    title_key: "block.admission.program_choice.title"
    fields:
      - id: "requested_program"
        type: "select"
        required: true
        label_key: "field.requested_program.label"
```

Rules:

- Blocks are ordered.
- Existing blocks should be reused when possible.
- New blocks must include enough metadata to create a draft.
- Sensitive blocks must declare their sensitivity and validation requirements.

---

## 12. Fields

A field represents one data input.

```yaml
fields:
  - id: "legal_family_name"
    type: "text"
    required: true
    label_key: "field.legal_family_name.label"
    help_key: "field.legal_family_name.help"
```

### Supported Field Types

Initial supported types:

```text
text
textarea
email
phone
date
number
select
multiselect
radio
checkbox
file
consent
section
computed
hidden
```

### Field Rules

Field IDs must be:

- lowercase;
- stable;
- machine-readable;
- not translated;
- not personally identifying;
- not culturally sensitive by themselves.

Good examples:

```text
legal_family_name
legal_given_name
preferred_name
date_of_birth
email_primary
phone_primary
program_code
term_code
consent_given
supporting_document
```

Bad examples:

```text
name_field_1
question_7
nom
innu_student_name
female_indigenous_applicant
adm001_field_final_v3
```

---

## 13. Options

Select, radio and multiselect fields may define options.

```yaml
options:
  - key: "term.fall"
  - key: "term.winter"
  - key: "term.summer"
```

Option keys should be stable and connected to lexicon entries.

Recommended translation key pattern:

```text
option.{option_id}.label
```

Example:

```text
option.term.fall.label
option.term.winter.label
option.term.summer.label
```

---

## 14. Translation Keys

Blueprints should use translation keys instead of hardcoding every label in every language.

Recommended patterns:

```text
form.{form_id}.title
form.{form_id}.description
block.{block_id}.title
field.{field_id}.label
field.{field_id}.help
option.{option_id}.label
status.{status_id}.label
message.{message_id}
```

Examples:

```text
form.ADM-001.title
form.ADM-001.description
block.identity.basic.title
field.legal_family_name.label
field.legal_family_name.help
option.term.fall.label
status.submitted.label
message.required_field
```

---

## 15. Translation Drafts

A blueprint may include draft translations.

```yaml
translations:
  - key: "form.ADM-001.title"
    fr: "Demande d’admission générale"
    en: "General admission application"
    status:
      fr: "human_reviewed"
      en: "machine_generated"
      innu: "missing"
```

Rules:

- Draft translations may be imported into the Lexicon.
- Missing translations must be allowed.
- Machine-generated translations must not be treated as validated.
- Sensitive or Indigenous-language translations require human validation.

---

## 16. Workflow

A blueprint may attach or define a workflow.

```yaml
workflow:
  id: "WF-ADM-001"
  initial_status: "draft"
  statuses:
    - "draft"
    - "submitted"
    - "received"
    - "incomplete"
    - "waiting_on_requester"
    - "in_review"
    - "approved"
    - "refused"
    - "closed"
    - "archived"
```

Recommended submission lifecycle statuses:

```text
draft
submitted
received
incomplete
waiting_on_requester
waiting_internal
in_review
in_validation
approved
refused
withdrawn
expired
executed
closed
archived
```

Do not use `approved` and `executed` interchangeably.

A submission may be approved but not yet executed.

---

## 17. Publishing

Publishing targets define what KeyFlow should prepare after validation.

```yaml
publishing:
  targets:
    - "web_form"
    - "google_forms"
    - "pdf"
```

Supported publication targets:

```text
web_form
google_forms
pdf
printable_html
json_schema
portal_form
api_package
```

Rules:

- Publication targets are generated outputs.
- Publication targets are never the source of truth.
- Importing a blueprint should not automatically publish the form.
- Publishing must happen through a separate approval step.

---

## 18. AI Metadata

Blueprints generated by AI should include an `ai` section.

```yaml
ai:
  generated_by: "chatgpt"
  content_status: "machine_generated"
  requires_human_validation: true
  notes:
    - "This blueprint was generated by AI and must be reviewed."
```

Rules:

- AI-generated content starts as `machine_generated`.
- AI-generated blueprints create drafts only.
- AI must not be treated as a validator.
- Human validation is required before official publication.

Canonical sentence:

> AI drafts. KeyFlow structures. Humans validate. KeyFlow publishes.

---

## 19. Validation Requirements

KeyFlow must validate blueprints before import.

Validation should check:

- blueprint schema validity;
- unsupported fields;
- unsupported field types;
- duplicate field IDs;
- invalid translation key patterns;
- missing required fields;
- unknown blocks;
- block conflicts;
- workflow status validity;
- sensitive content classification;
- publication target validity;
- missing validation requirements;
- AI-generated status;
- version conflicts.

Example validation result:

```json
{
  "valid": true,
  "form_id": "ADM-001",
  "new_blocks": 1,
  "reused_blocks": 5,
  "new_fields": 2,
  "warnings": [
    "Indigenous-language targets require human validation.",
    "Block nation.community contains sensitive content."
  ],
  "ready_to_publish": false,
  "next_action": "save_as_draft"
}
```

---

## 20. Import Lifecycle

The Form Blueprint import lifecycle is:

```text
pasted_or_uploaded
→ parsed
→ schema_validated
→ policy_validated
→ preview_generated
→ user_confirmed
→ draft_created
→ review_required
→ validated
→ publishable
```

KeyFlow should reject or block import when:

- the blueprint is malformed;
- required IDs are missing;
- unsupported field types are used;
- field IDs conflict with existing definitions;
- sensitive content lacks required review;
- the blueprint attempts to publish directly;
- the blueprint includes executable code.

---

## 21. Preview and Diff

Before creating a draft, KeyFlow should display a preview.

The preview should show:

- form to create or update;
- reused blocks;
- new blocks;
- new fields;
- translation keys to create;
- missing translations;
- workflow changes;
- publishing targets;
- validation warnings;
- sensitive content warnings.

Example:

```text
Blueprint Preview

Form: ADM-001
Action: Create draft form version
Blocks reused: 5
Blocks created: 1
Fields created: 2
Translation keys created: 14
Sensitive blocks: nation.community
Human validation required: yes
Ready to publish: no
```

---

## 22. Security Rules

Form Blueprints must never bypass KeyFlow security.

Non-negotiable rules:

```text
Never execute AI-generated code.
Never import directly into published status.
Never publish machine-generated sensitive language.
Never allow arbitrary scripts inside blueprints.
Never use Google Forms as the source of truth.
Never translate field IDs.
Never store sensitive meaning inside visible IDs.
Never bypass audit logs for official changes.
```

If a blueprint contains executable code, KeyFlow must reject it.

Rejected examples:

```yaml
script: "FormApp.create('Admission Form')"
```

```yaml
javascript: |
  fetch("https://example.com/delete-all")
```

```yaml
on_import:
  run: "npm install && node publish.js"
```

---

## 23. Error Handling

Blueprint imports should fail safely.

If an import fails:

- no partial published content should be created;
- imported drafts should be rolled back or marked as failed;
- errors should be shown clearly;
- sensitive content should not be logged in plain text;
- the audit log should record the failed import event;
- the user should be able to download the validation report.

Example error:

```json
{
  "valid": false,
  "errors": [
    {
      "path": "blocks[3].fields[0].id",
      "code": "duplicate_field_id",
      "message": "The field ID requested_program already exists with a different type."
    }
  ]
}
```

---

## 24. Audit Requirements

Every blueprint import must create an audit event.

Audit event should include:

- actor;
- timestamp;
- blueprint version;
- form ID;
- import result;
- validation warnings;
- created draft IDs;
- changed objects;
- source type;
- AI-generated flag.

Do not store sensitive personal data in audit logs.

---

## 25. Recommended ChatGPT Prompt Template

Users may ask ChatGPT to generate a Form Blueprint using this template:

```text
You are helping me create a KeyFlow Form Blueprint.

KeyFlow is a multilingual form and workflow engine.
It builds official forms from reusable blocks, stable field IDs, translation keys, validation rules and workflow statuses.

Return only valid YAML.
Do not include explanations.
Do not include executable code.
Do not invent Indigenous-language translations.
Use translation keys when a translation is missing.
Mark sensitive or Indigenous-language content as requiring human validation.

Create a KeyFlow Form Blueprint for the following form:

Form code:
[FORM_CODE]

Form name:
[FORM_NAME]

Purpose:
[PURPOSE]

Required blocks:
[BLOCKS]

Fields:
[FIELDS]

Languages:
[LANGUAGES]

Workflow:
[WORKFLOW]

Publishing targets:
[TARGETS]
```

---

## 26. Example User Prompt

```text
You are helping me create a KeyFlow Form Blueprint.

Return only valid YAML.

Create a form for ADM-001 — General Admission Application.

The form should include:
- basic identity
- contact information
- language profile
- Nation or community declaration
- program choice
- document upload
- general consent
- final review and submission

Languages:
- fr
- en
- innu
- atikamekw
- cri

Publishing targets:
- web_form
- google_forms
- pdf

All Indigenous-language translations must be marked as requiring human validation.
```

---

## 27. Implementation Notes

The backend should treat blueprint import as an application service.

Recommended service name:

```text
BlueprintImportService
```

Recommended internal steps:

```text
parseBlueprint()
validateBlueprintSchema()
validateBlueprintPolicies()
detectConflicts()
generatePreview()
createDraftFromBlueprint()
writeAuditEvent()
emitDomainEvent()
```

Recommended domain event:

```text
FormBlueprintImported
```

Recommended audit event:

```text
blueprint.imported
```

---

## 28. Related Documents

- `docs/00-overview/00-documentation-variables.md`
- `docs/01-architecture/00-architecture-overview.md`
- `docs/02-domain/03-block-library.md`
- `docs/02-domain/04-field-dictionary.md`
- `docs/02-domain/05-lexicon.md`
- `docs/04-workflows/02-blueprint-import-lifecycle.md`
- `docs/05-ai-integration/00-ai-overview.md`
- `docs/05-ai-integration/04-blueprint-validation.md`
- `docs/08-security/03-audit-and-traceability.md`
- `docs/10-adr/0006-use-form-blueprints-instead-of-scripts.md`

---

## 29. Summary

A KeyFlow Form Blueprint is the safe bridge between human or AI-assisted form authoring and the KeyFlow form engine.

It allows a user to describe a form once, in a structured declarative format, while KeyFlow remains responsible for validation, preview, draft creation, human review, publication and audit history.

Short version:

> Form Blueprints describe. KeyFlow validates. Humans approve. KeyFlow publishes.
