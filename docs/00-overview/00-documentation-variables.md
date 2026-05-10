# Documentation Variables

This file defines the shared vocabulary, constants and naming rules used across the KeyFlow documentation.

All documentation files should align with these terms unless an Architecture Decision Record explicitly changes them.

---

## 1. Product Identity

| Variable | Value |
|---|---|
| Product name | KeyFlow |
| Product category | Multilingual form and workflow engine |
| Short description | KeyFlow builds official forms from reusable blocks, central translations and workflow rules. |
| Core sentence | KeyFlow turns forms into clear institutional workflows. |
| Human-facing tagline | Forms that lead somewhere. |
| Technical tagline | One source, every form, every language. |

---

## 2. Product Definition

**KeyFlow** is a multilingual form and workflow engine.

It allows institutions to create official forms from reusable blocks, manage field labels and translations through a central lexicon, publish forms to multiple targets, and track submissions, versions, validation decisions and audit history from a single source of truth.

KeyFlow is not just a form builder.

It is a system for turning a request into a structured institutional process.

---

## 3. Core Principle

The central principle of KeyFlow is:

> One canonical form structure, many languages, many outputs.

This means:

- the form structure is defined once;
- fields have stable IDs;
- translations are stored separately;
- blocks are reusable;
- workflows are explicit;
- publishing targets are generated from the same source;
- Google Forms, PDF and web forms are outputs, not the source of truth.

---

## 4. Canonical Terms

Use these terms consistently across the documentation.

| Term | Definition |
|---|---|
| Form | A structured entry point into an institutional process. |
| Form Blueprint | A declarative YAML or JSON document that tells KeyFlow what to build. |
| Form Definition | The internal canonical structure of a form. |
| Form Version | A frozen version of a form definition. |
| Block | A reusable group of fields. |
| Field | A single data input with a stable identifier. |
| Field ID | A stable machine-readable identifier for a field. |
| Translation Key | A stable key used to retrieve labels, help text, options and messages. |
| Lexicon | The central multilingual dictionary used by KeyFlow. |
| Workflow | The official sequence of statuses and actions attached to a form. |
| Submission | A completed or partially completed response to a form. |
| Publication Target | A destination format such as web, PDF or Google Forms. |
| Validation Desk | The review space for translations, sensitive terms and publication approval. |
| Adapter | A technical connector that translates KeyFlow data into an external system. |
| Source of Truth | The authoritative internal KeyFlow database and model. |

---

## 5. Terms to Avoid

Avoid these terms unless discussing them critically.

| Avoid | Use Instead | Reason |
|---|---|---|
| Script | Blueprint | Blueprints are declarative and safer than executable scripts. |
| Google Form as source | Google Forms output | Google Forms must not become the source of truth. |
| Translation file | Lexicon entry | Translations are part of a structured lexicon. |
| Form copy | Form version | Copies create ambiguity; versions create traceability. |
| Free text structure | Form Blueprint | KeyFlow needs structured input. |
| AI-approved | AI-generated draft | AI does not approve official content. |
| Super admin cultural role | Cultural validator / validation committee | Avoid informal or culturally insensitive authority labels. |

---

## 6. Blueprint Terminology

The public term is:

```text
KeyFlow Form Blueprint
````

A Form Blueprint is a declarative document that describes a form.

It may include:

* form metadata;
* reusable blocks;
* fields;
* translation keys;
* workflow statuses;
* validation requirements;
* publishing targets.

Blueprints do not execute code.

They describe what KeyFlow should build.

Internal technical systems may refer to the parsed blueprint as a `manifest`, but public documentation should use **Blueprint**.

---

## 7. AI Positioning

Use this sentence consistently:

> AI drafts. KeyFlow structures. Humans validate. KeyFlow publishes.

AI may help generate:

* Form Blueprints;
* field suggestions;
* reusable block suggestions;
* translation keys;
* draft labels;
* draft help text;
* draft workflow proposals;
* draft translations.

AI must not independently validate:

* Indigenous-language translations;
* culturally sensitive terms;
* consent language;
* legal commitments;
* institutional policy;
* data sensitivity classifications;
* publication readiness.

All AI-generated content starts with the status:

```text
machine_generated
```

It must be reviewed before publication.

---

## 8. Canonical Architecture Statement

Use this statement when describing the architecture:

> KeyFlow is a modular monolith with a hexagonal architecture. Its domain model is independent from external publishing targets such as Google Forms, PDF generators, AI providers and web renderers.

Canonical architecture style:

```text
Modular monolith
Hexagonal architecture
PostgreSQL as source of truth
Adapters for external systems
Background workers for publishing and integrations
Audit log for traceability
Transactional outbox for reliable events
```

---

## 9. Main Modules

Use these module names consistently.

| Module            | Responsibility                                                   |
| ----------------- | ---------------------------------------------------------------- |
| Form Registry     | Official registry of forms and form versions.                    |
| Block Library     | Reusable blocks shared across forms.                             |
| Field Dictionary  | Stable field definitions and field IDs.                          |
| Lexicon           | Translation keys, labels, help text and multilingual status.     |
| Validation Desk   | Human review and approval of translations and sensitive content. |
| Publishing Engine | Generates outputs such as web forms, PDFs and Google Forms.      |
| Workflow Engine   | Manages statuses, transitions and institutional processes.       |
| Response Hub      | Stores and manages submissions.                                  |
| Audit Log         | Records important changes and decisions.                         |
| Adapter Layer     | Connects KeyFlow to external systems.                            |

---

## 10. Canonical Data Objects

Use these object names in diagrams, schemas and API documentation.

```text
Form
FormVersion
Block
BlockVersion
Field
FieldOption
TranslationKey
TranslationEntry
Workflow
WorkflowStep
WorkflowTransition
Submission
SubmissionValue
SubmissionEvent
ValidationDecision
PublicationJob
PublicationTarget
AuditEvent
Attachment
User
Role
Permission
```

---

## 11. Stable Field ID Rules

Field IDs must be:

* lowercase;
* English-based;
* stable over time;
* machine-readable;
* not translated;
* not personally identifying;
* not culturally sensitive by themselves.

Good examples:

```text
legal_family_name
legal_given_name
preferred_name
date_of_birth
student_id
email_primary
phone_primary
program_code
term_code
consent_given
supporting_document
```

Bad examples:

```text
nom
name_field_1
question_7
innu_student_name
female_indigenous_applicant
adm001_field_final_v3
```

---

## 12. Translation Key Rules

Translation keys must be stable and descriptive.

Recommended pattern:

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

## 13. Translation Statuses

Use these statuses consistently.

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

Definitions:

| Status            | Meaning                                            |
| ----------------- | -------------------------------------------------- |
| missing           | No translation exists yet.                         |
| draft             | A human or system draft exists.                    |
| machine_generated | Generated by AI or machine translation.            |
| human_reviewed    | Reviewed by a person but not officially validated. |
| validated         | Approved for official use.                         |
| sensitive         | Requires cultural, legal or institutional review.  |
| deprecated        | Previously used but no longer recommended.         |
| do_not_use        | Explicitly blocked from official use.              |

---

## 14. Form Lifecycle Statuses

Use these statuses for form definitions.

```text
draft
in_review
validated
published
deprecated
archived
```

Lifecycle:

```text
draft
→ in_review
→ validated
→ published
→ deprecated
→ archived
```

---

## 15. Submission Lifecycle Statuses

Use these statuses for submitted requests.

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

A request may be approved but not yet executed.

---

## 16. Publication Targets

Canonical publication target names:

```text
web_form
google_forms
pdf
printable_html
json_schema
portal_form
api_package
```

Rule:

> Publication targets are generated outputs. They are never the source of truth.

---

## 17. Supported Language Variables

Documentation examples may use these language codes.

```text
fr
en
innu
atikamekw
cri
anishinaabemowin
miqmaq
inuktitut
mohawk
```

Rules:

* `fr` and `en` may be used for early MVP examples.
* Indigenous-language values must be treated as requiring human validation unless explicitly marked as validated.
* Do not invent official Indigenous-language terms in documentation examples.
* Use placeholders when needed.

Example:

```yaml
languages:
  source: fr
  targets:
    - en
    - innu
    - atikamekw
    - cri
```

---

## 18. Role Names

Use these role names consistently.

```text
system_admin
form_owner
block_manager
field_manager
translator
language_validator
cultural_validator
workflow_manager
submission_agent
auditor
requester
```

Human-readable labels:

| Role               | Label                |
| ------------------ | -------------------- |
| system_admin       | System Administrator |
| form_owner         | Form Owner           |
| block_manager      | Block Manager        |
| field_manager      | Field Manager        |
| translator         | Translator           |
| language_validator | Language Validator   |
| cultural_validator | Cultural Validator   |
| workflow_manager   | Workflow Manager     |
| submission_agent   | Submission Agent     |
| auditor            | Auditor              |
| requester          | Requester            |

---

## 19. Security Defaults

Default security assumptions:

```text
deny_by_default
least_privilege
audit_sensitive_access
separate_translation_from_submission_data
separate_sensitive_data_from_general_submission_data
encrypt_attachments
version_official_forms
require_human_validation_for_sensitive_content
```

Rules:

* translators can view labels and translation keys;
* translators should not view personal submissions by default;
* validators can review assigned content only;
* agents can process submissions for their domain only;
* sensitive fields require explicit classification;
* publication requires permission and validation.

---

## 20. Sensitive Content Categories

Use these categories when classifying fields or text.

```text
personal_identity
contact_information
indigenous_identity
community_affiliation
language_profile
health_information
accessibility_accommodation
financial_information
legal_information
cultural_protocol
sensitive_knowledge
minor_information
emergency_contact
attachment
```

Sensitive fields require stricter access control and audit logging.

---

## 21. Documentation File Naming Rules

Use lowercase kebab-case for documentation files.

Good:

```text
product-vision.md
architecture-overview.md
form-registry.md
field-dictionary.md
google-forms-adapter.md
human-validation.md
```

Avoid:

```text
ProductVision.md
architecture overview.md
FormRegistryFinal.md
new_doc_v3.md
```

---

## 22. Documentation Tone

All KeyFlow documentation should be:

* clear;
* direct;
* implementation-oriented;
* explicit about constraints;
* careful with cultural and linguistic validation;
* consistent with this variables file.

Avoid marketing-heavy language in technical documentation.

Prefer:

> KeyFlow stores translations separately from form structure.

Avoid:

> KeyFlow magically transforms your institution with seamless AI-powered intelligence.

---

## 23. Standard Summary

Use this paragraph when a short product summary is needed:

> KeyFlow is a multilingual form and workflow engine. It builds official forms from reusable blocks, manages translations through a central lexicon, publishes to web, PDF or Google Forms, and tracks submissions, validation, versions and audit history from a single source of truth.

---

## 24. Standard AI Summary

Use this paragraph when explaining AI integration:

> KeyFlow uses AI as an authoring assistant, not as an authority. AI can generate Form Blueprints, draft labels, translation keys and workflow suggestions. KeyFlow validates the structure, shows a preview, creates a draft and requires human validation before publication.

---

## 25. Standard Architecture Summary

Use this paragraph when explaining architecture:

> KeyFlow uses a modular monolith with a hexagonal architecture. The domain model remains independent from external systems. Google Forms, PDF generators, AI providers and web renderers are connected through adapters and treated as outputs, not as the source of truth.

---

## 26. Non-Negotiable Rules

These rules apply across the project.

```text
Never execute AI-generated code.
Never publish machine-generated sensitive language without validation.
Never use Google Forms as the source of truth.
Never translate field IDs.
Never store sensitive meaning inside visible IDs.
Never create a form without a version.
Never treat a submission as complete without a lifecycle status.
Never bypass the audit log for official changes.
```

---

## 27. Change Control

Changes to this file affect the entire documentation set.

Any change to the following items should require an Architecture Decision Record:

* product definition;
* architecture style;
* data source of truth;
* field ID rules;
* translation status model;
* form lifecycle model;
* submission lifecycle model;
* AI validation rules;
* security defaults;
* publication target model.

```
Status: Active
Owner: KeyFlow Architecture
Last reviewed: TBD
```


