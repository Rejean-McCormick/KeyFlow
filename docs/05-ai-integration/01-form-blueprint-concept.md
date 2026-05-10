docs/05-ai-integration/01-form-blueprint-concept.md
```

This draft aligns with the institutional form/workflow framework, the AI-assisted but human-validated content model, and the multilingual lexicon approach already defined for KeyFlow.   

````md
# Form Blueprint Concept

## 1. Purpose

A **KeyFlow Form Blueprint** is a declarative document that tells KeyFlow what form to build.

It is designed to let humans, AI assistants and external tools describe forms in a structured format without executing code.

A Form Blueprint can define:

- form metadata;
- reusable blocks;
- fields;
- translation keys;
- workflow statuses;
- validation requirements;
- publication targets.

KeyFlow reads the blueprint, validates it, shows a preview, creates a draft and requires human validation before publication.

---

## 2. Core Definition

A **Form Blueprint** is a YAML or JSON document that describes a form in a format KeyFlow can understand.

It is not executable code.

It does not directly create a Google Form, PDF or web form.

Instead, it describes the intended form structure. KeyFlow then compiles that structure into internal form definitions and publication targets.

Canonical sentence:

> A Form Blueprint tells KeyFlow what to build without executing arbitrary code.

---

## 3. Why Blueprints Exist

KeyFlow is designed to avoid the manual duplication of forms across languages, formats and systems.

Without blueprints, users would need to manually create:

- one form structure;
- multiple translated versions;
- repeated blocks;
- duplicated fields;
- separate Google Forms;
- separate PDF versions;
- separate workflows.

This creates inconsistency.

Blueprints solve this by providing one structured source that KeyFlow can validate, transform and publish.

The principle is:

> One blueprint, one canonical form structure, many languages, many outputs.

---

## 4. Why Not Scripts?

Users may ask an AI assistant to generate something that KeyFlow can use.

The unsafe approach would be to ask AI to generate an executable script.

For example:

```javascript
FormApp.create("Admission Form");
form.addTextItem().setTitle("Legal family name");
````

This is not the preferred KeyFlow model.

Scripts are risky because they can:

* execute arbitrary logic;
* bypass KeyFlow validation;
* create inconsistent forms;
* skip audit logging;
* ignore translation status;
* publish before human review;
* depend on external APIs directly;
* expose sensitive data handling mistakes.

KeyFlow uses blueprints instead.

Blueprints are declarative.

They describe the desired result.

They do not execute.

---

## 5. Blueprint vs Script

| Concept                 | Script                   | Form Blueprint        |
| ----------------------- | ------------------------ | --------------------- |
| Type                    | Executable code          | Declarative structure |
| Safety                  | Higher risk              | Lower risk            |
| AI-generated use        | Not recommended          | Recommended           |
| KeyFlow validation      | Harder                   | Required              |
| Auditability            | Weak unless controlled   | Strong                |
| Publication control     | Can bypass system rules  | Controlled by KeyFlow |
| Human review            | Optional unless enforced | Required by design    |
| External dependencies   | Can call them directly   | Uses KeyFlow adapters |
| Recommended for KeyFlow | No                       | Yes                   |

---

## 6. Blueprint Lifecycle

A Form Blueprint follows this lifecycle:

```text
generated
→ imported
→ parsed
→ validated
→ previewed
→ saved_as_draft
→ reviewed
→ approved
→ published
```

### 6.1 Generated

A blueprint may be created by:

* a human user;
* ChatGPT or another AI assistant;
* a migration tool;
* an internal form designer;
* an import from an existing PDF, spreadsheet or Google Form.

### 6.2 Imported

The user pastes or uploads the blueprint into KeyFlow.

### 6.3 Parsed

KeyFlow parses the YAML or JSON and checks whether the document is syntactically valid.

### 6.4 Validated

KeyFlow validates the structure against the official blueprint schema.

Validation includes:

* required fields;
* valid field types;
* valid block references;
* valid language codes;
* stable field IDs;
* translation key format;
* workflow status format;
* publishing target format;
* sensitive content classification.

### 6.5 Previewed

KeyFlow shows a human-readable preview of what will be created or changed.

### 6.6 Saved as Draft

If the blueprint is valid, KeyFlow creates a draft form definition.

### 6.7 Reviewed

Humans review the form structure, labels, translation keys, sensitive fields and workflow.

### 6.8 Approved

Authorized users approve the draft.

### 6.9 Published

KeyFlow publishes the approved form to selected targets.

Publication targets may include:

* web form;
* Google Forms;
* PDF;
* printable HTML;
* JSON Schema;
* portal form;
* API package.

---

## 7. AI Role

AI can generate Form Blueprints, but AI is not an authority.

Use this standard sentence:

> AI drafts. KeyFlow structures. Humans validate. KeyFlow publishes.

AI may help with:

* initial form structure;
* block suggestions;
* field suggestions;
* translation key generation;
* draft labels;
* draft help text;
* draft option lists;
* draft workflow statuses;
* blueprint cleanup;
* detecting missing fields;
* identifying likely duplicate fields.

AI must not independently approve:

* Indigenous-language translations;
* culturally sensitive terms;
* official institutional terminology;
* consent language;
* legal language;
* data sensitivity classifications;
* publication readiness.

All AI-generated blueprint content should be treated as draft content.

---

## 8. Blueprint Types

KeyFlow may support several blueprint types.

| Blueprint Type       | Purpose                                                 |
| -------------------- | ------------------------------------------------------- |
| Form Blueprint       | Defines a complete form.                                |
| Block Blueprint      | Defines a reusable block.                               |
| Workflow Blueprint   | Defines workflow statuses and transitions.              |
| Lexicon Blueprint    | Defines translation keys and draft labels.              |
| Migration Blueprint  | Describes how to convert an existing form into KeyFlow. |
| Publishing Blueprint | Describes publication targets and settings.             |

This document focuses on the **Form Blueprint**.

---

## 9. Minimal Form Blueprint Example

```yaml
blueprint_version: "1.0"
blueprint_type: "form"

form:
  id: "ADM-001"
  domain: "admissions"
  status: "draft"
  title_key: "form.ADM-001.title"
  description_key: "form.ADM-001.description"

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

  - id: "admission.program_choice"
    create_if_missing: true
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

workflow:
  id: "WF-ADM-001"
  initial_status: "draft"
  statuses:
    - "draft"
    - "submitted"
    - "received"
    - "in_review"
    - "incomplete"
    - "approved"
    - "refused"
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
```

---

## 10. Required Top-Level Properties

A valid Form Blueprint should include these top-level sections.

| Property            |                 Required | Purpose                                |
| ------------------- | -----------------------: | -------------------------------------- |
| `blueprint_version` |                      Yes | Declares the blueprint schema version. |
| `blueprint_type`    |                      Yes | Declares the blueprint type.           |
| `form`              |                      Yes | Defines form metadata.                 |
| `languages`         |                      Yes | Defines source and target languages.   |
| `blocks`            |                      Yes | Defines or references form blocks.     |
| `workflow`          |              Recommended | Defines the lifecycle of a submission. |
| `publishing`        |              Recommended | Defines intended publication targets.  |
| `ai`                | Required if AI-generated | Defines AI-generation metadata.        |

---

## 11. Form Section

The `form` section defines the official form identity.

Example:

```yaml
form:
  id: "ADM-001"
  domain: "admissions"
  status: "draft"
  title_key: "form.ADM-001.title"
  description_key: "form.ADM-001.description"
```

Rules:

* `form.id` must be stable.
* `form.id` must not contain sensitive personal or cultural information.
* `form.domain` must use an approved institutional domain.
* `form.status` should start as `draft`.
* `title_key` and `description_key` must point to lexicon entries.

---

## 12. Languages Section

The `languages` section defines the source language and target languages.

Example:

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

* Field IDs are never translated.
* Translation keys are never translated.
* Labels and help text are translated through the lexicon.
* Indigenous-language translations require human validation unless already validated.
* Missing translations should not block draft creation.
* Missing translations should block official publication in that language.

---

## 13. Blocks Section

The `blocks` section defines the form composition.

A block may be reused:

```yaml
blocks:
  - id: "identity.basic"
    reuse_existing: true
```

A block may also be created if missing:

```yaml
blocks:
  - id: "admission.program_choice"
    create_if_missing: true
    fields:
      - id: "requested_program"
        type: "select"
        required: true
        label_key: "field.requested_program.label"
```

Rules:

* Prefer reusable blocks over one-off fields.
* Use existing blocks when possible.
* New blocks should have stable IDs.
* Blocks should group fields that belong together.
* Blocks should not mix unrelated responsibilities.

Good block examples:

```text
identity.basic
contact.main
language.profile
nation.community
documents.upload
consent.general
review.submit
```

---

## 14. Fields

Fields define individual data inputs.

Example:

```yaml
fields:
  - id: "legal_family_name"
    type: "text"
    required: true
    label_key: "field.legal_family_name.label"
    help_key: "field.legal_family_name.help"
```

Field IDs must be:

* lowercase;
* stable;
* machine-readable;
* English-based;
* not translated;
* not personally identifying;
* not culturally sensitive by themselves.

Good examples:

```text
legal_family_name
legal_given_name
preferred_name
date_of_birth
email_primary
program_code
term_code
consent_given
supporting_document
```

Bad examples:

```text
nom
field_1
question_7
final_name_v2
innu_applicant_name
female_indigenous_applicant
```

---

## 15. Supported Field Types

Initial supported field types:

```text
text
long_text
email
phone
date
number
select
multi_select
checkbox
radio
file_upload
consent
section
information
```

Future field types may include:

```text
address
signature
calculated
conditional_group
repeatable_group
appointment_slot
```

---

## 16. Translation Keys

Blueprints should reference translation keys instead of hardcoding labels.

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

Example:

```yaml
label_key: "field.legal_family_name.label"
help_key: "field.legal_family_name.help"
```

This allows the same form structure to be published in multiple languages.

---

## 17. Translation Status

AI-generated labels and translations must start as:

```text
machine_generated
```

Allowed translation statuses:

```text
missing
draft
machine_generated
human_reviewed
validated
sensitive
deprecated
do_not_use
```

Official publication requires the appropriate validation status.

Recommended rule:

| Content Type                 | Minimum Status for Draft | Minimum Status for Publication |
| ---------------------------- | ------------------------ | ------------------------------ |
| French administrative label  | draft                    | validated                      |
| English administrative label | draft                    | validated                      |
| Indigenous-language label    | machine_generated        | validated                      |
| Sensitive term               | sensitive                | validated                      |
| Consent language             | draft                    | validated                      |
| Legal language               | draft                    | validated                      |

---

## 18. Workflow Section

The `workflow` section defines how a submission moves through the institution.

Example:

```yaml
workflow:
  id: "WF-ADM-001"
  initial_status: "draft"
  statuses:
    - "draft"
    - "submitted"
    - "received"
    - "in_review"
    - "incomplete"
    - "approved"
    - "refused"
    - "archived"
```

Rules:

* Every official form should have a workflow.
* Submission status must be explicit.
* `approved` and `executed` must not be treated as the same status.
* `closed` and `archived` must not be treated as the same status.

---

## 19. Publishing Section

The `publishing` section defines intended outputs.

Example:

```yaml
publishing:
  targets:
    - "web_form"
    - "google_forms"
    - "pdf"
```

Allowed publication targets:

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

* Publication targets are generated outputs.
* They are not the source of truth.
* Google Forms must be treated as an adapter target.
* PDF must be treated as an adapter target.
* The internal KeyFlow form definition remains canonical.

---

## 20. AI Metadata Section

The `ai` section is required when a blueprint is AI-generated.

Example:

```yaml
ai:
  generated_by: "chatgpt"
  content_status: "machine_generated"
  requires_human_validation: true
```

Recommended properties:

| Property                    | Purpose                                |
| --------------------------- | -------------------------------------- |
| `generated_by`              | Identifies the AI tool or assistant.   |
| `content_status`            | Marks the generated content status.    |
| `requires_human_validation` | Forces review before publication.      |
| `prompt_id`                 | Optional reference to the prompt used. |
| `generated_at`              | Optional generation timestamp.         |
| `review_notes`              | Optional reviewer notes.               |

---

## 21. Import Flow

The import flow should be predictable and safe.

```text
User pastes blueprint
→ KeyFlow parses blueprint
→ KeyFlow validates schema
→ KeyFlow checks conflicts
→ KeyFlow detects sensitive content
→ KeyFlow shows preview
→ User confirms import
→ KeyFlow creates draft
→ Human validation begins
```

KeyFlow should never publish directly from an imported AI-generated blueprint.

---

## 22. Validation Report

After import, KeyFlow should show a validation report.

Example:

```text
Blueprint validation result

Valid: yes
Form: ADM-001
New blocks: 1
Reused blocks: 3
New fields: 2
Missing translations: 12
Sensitive fields detected: nation.community, language.profile
Human validation required: yes
Ready to publish: no
```

Possible actions:

```text
Save as draft
Generate preview
Send to translation review
Send to cultural validation
Export normalized blueprint
Cancel import
```

---

## 23. Conflict Detection

KeyFlow must detect conflicts before creating a draft.

Examples:

| Conflict                      | Example                                              | Expected Action                             |
| ----------------------------- | ---------------------------------------------------- | ------------------------------------------- |
| Existing form ID              | `ADM-001` already exists                             | Ask whether to create a new version.        |
| Duplicate field ID            | `email_primary` already exists with a different type | Block import or require mapping.            |
| Missing block                 | `identity.basic` not found                           | Create only if `create_if_missing` is true. |
| Invalid language code         | `cree-east` not recognized                           | Block import or require correction.         |
| Missing translation key       | `field.x.label` not found                            | Create draft lexicon entry.                 |
| Sensitive field               | `nation.community`                                   | Require sensitive classification.           |
| Publishing target unavailable | `google_forms` disabled                              | Allow draft but block publication.          |

---

## 24. Security Rules

Blueprint imports must follow strict security rules.

Rules:

* Never execute AI-generated code.
* Never publish directly from an AI-generated blueprint.
* Never skip schema validation.
* Never skip human validation for sensitive content.
* Never allow field IDs to contain sensitive meaning.
* Never allow publication targets to override permissions.
* Never allow a blueprint to change audit history.
* Never allow a blueprint to grant user permissions.
* Never allow a blueprint to bypass workflow rules.

---

## 25. Non-Goals

Form Blueprints are not intended to:

* replace human governance;
* validate cultural content;
* approve translations;
* execute scripts;
* replace the lexicon;
* replace the form registry;
* replace workflow ownership;
* directly call Google Forms;
* directly write to the production database;
* bypass audit logging.

---

## 26. Human Validation Requirements

Human validation is required before publication when a blueprint includes:

* Indigenous-language translations;
* cultural protocols;
* sensitive knowledge;
* consent language;
* legal terms;
* health information;
* accessibility or accommodation information;
* financial information;
* identity-related fields;
* community or Nation affiliation;
* forms for minors;
* official institutional terminology.

---

## 27. Relationship to the Lexicon

A blueprint may propose translation keys.

It may also propose draft labels.

However, official text belongs to the Lexicon.

Blueprints should not become independent translation stores.

Correct model:

```text
Form Blueprint
→ proposes translation keys
→ creates draft lexicon entries
→ lexicon review
→ validated translations
→ publication
```

Incorrect model:

```text
Form Blueprint
→ hardcoded labels in every language
→ publication
```

---

## 28. Relationship to the Form Registry

A blueprint may create a draft form.

The Form Registry remains the official source for:

* form ID;
* form owner;
* form version;
* form status;
* domain;
* confidentiality level;
* publication status;
* retention rule.

Blueprints do not replace the Form Registry.

---

## 29. Relationship to Publishing Adapters

Blueprints do not know how to create Google Forms, PDFs or web forms.

They only describe the form.

Publishing adapters handle the target-specific conversion.

```text
Form Blueprint
→ KeyFlow Form Definition
→ Publishing Engine
→ Google Forms Adapter
→ Google Form
```

This keeps external system limitations outside the domain model.

---

## 30. Example ChatGPT Prompt

Users may ask ChatGPT to generate a blueprint using a standard prompt.

```text
You are helping me create a KeyFlow Form Blueprint.

KeyFlow is a multilingual form and workflow engine.
It builds official forms from reusable blocks, stable field IDs, translation keys, validation rules and workflow statuses.

Return only valid YAML.
Do not include explanations.
Do not invent Indigenous-language translations.
Use translation keys when a translation is missing.
Mark Indigenous-language content and sensitive terms as requiring human validation.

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

## 31. Example User Request to ChatGPT

```text
Create a KeyFlow Form Blueprint for ADM-001 — General Admission Application.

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
Return only valid YAML.
```

---

## 32. Expected AI Output Behavior

AI output should:

* return valid YAML or JSON;
* use stable field IDs;
* reuse known blocks when possible;
* mark generated content as `machine_generated`;
* avoid inventing sensitive translations;
* avoid direct executable code;
* avoid direct API calls;
* avoid publication commands;
* avoid permission changes.

AI output should not include:

* JavaScript;
* Python;
* SQL migrations;
* Google Apps Script;
* shell commands;
* hidden instructions;
* access tokens;
* invented validation claims.

---

## 33. Implementation Notes

Internally, KeyFlow should normalize every imported blueprint.

Recommended internal steps:

```text
parse_blueprint
validate_schema
normalize_ids
resolve_block_references
resolve_field_references
create_missing_translation_keys
detect_sensitive_content
generate_diff
create_draft_form_version
write_audit_event
```

Every import should create an audit event.

Example:

```text
BlueprintImported
BlueprintValidated
DraftFormVersionCreated
```

---

## 34. Recommended API Shape

Possible endpoint:

```http
POST /blueprints/validate
```

Purpose:

Validate a blueprint without importing it.

Possible endpoint:

```http
POST /blueprints/import
```

Purpose:

Import a valid blueprint and create a draft.

Possible endpoint:

```http
GET /blueprints/imports/{import_id}
```

Purpose:

Retrieve the import result, validation report and generated draft references.

---

## 35. Example Validation Response

```json
{
  "valid": true,
  "blueprint_type": "form",
  "form_id": "ADM-001",
  "changes": {
    "new_blocks": 1,
    "reused_blocks": 3,
    "new_fields": 2,
    "new_translation_keys": 12
  },
  "warnings": [
    {
      "code": "HUMAN_VALIDATION_REQUIRED",
      "message": "Indigenous-language targets require human validation before publication."
    },
    {
      "code": "SENSITIVE_FIELD_DETECTED",
      "field_id": "community_affiliation",
      "message": "This field requires sensitive data classification."
    }
  ],
  "ready_to_publish": false
}
```

---

## 36. Documentation Summary

A KeyFlow Form Blueprint is the safe bridge between AI-assisted authoring and institutional form generation.

It allows a user to ask an AI assistant for a structured form plan, paste the result into KeyFlow, validate it, preview it and turn it into a draft.

Blueprints keep AI useful without giving it authority over publication, translation validation, cultural validation or system execution.

The core rule is:

> Blueprints describe. KeyFlow validates. Humans approve. Adapters publish.


