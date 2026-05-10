# Block Library

## 1. Purpose

The Block Library is the reusable component system of KeyFlow.

A block is a structured group of fields that can be reused across multiple forms. Instead of rebuilding the same identity, contact, consent, document upload or language profile section in every form, KeyFlow stores these sections as reusable blocks.

The purpose of the Block Library is to reduce duplication, improve consistency, support multilingual publishing, and make form creation faster and safer.

---

## 2. Definition

A **Block** is a reusable group of fields, labels, help text, options, validation rules and display rules.

A block may represent:

- a common administrative section;
- a consent section;
- a document upload section;
- a language profile section;
- a cultural or protocol-related section;
- a workflow-related section;
- a review and submission section.

Example:

```text
identity.basic
contact.main
language.profile
documents.upload
consent.general
review.submit
````

A form is composed of blocks.

Example:

```yaml
form_id: ADM-001
blocks:
  - identity.basic
  - contact.main
  - language.profile
  - admission.program-choice
  - documents.upload
  - consent.general
  - review.submit
```

---

## 3. Core Principle

The central rule of the Block Library is:

> Reuse common structure. Customize only where the process truly differs.

Blocks allow KeyFlow to avoid duplicated form logic.

Without blocks:

```text
ADM-001 has its own identity fields.
REG-002 has its own identity fields.
FIN-004 has its own identity fields.
TERR-002 has its own identity fields.
```

With blocks:

```text
identity.basic is reused by ADM-001, REG-002, FIN-004 and TERR-002.
```

If the institution updates the official wording of a shared field, the update can be applied consistently across all forms that use the block.

---

## 4. What Blocks Are Not

A block is not:

* a full form;
* a workflow;
* a translation file;
* a database table by itself;
* a visual-only UI component;
* a script;
* an AI-generated free-text section.

A block is a domain object.

It belongs to the canonical KeyFlow model and can be rendered to different publishing targets.

---

## 5. Relationship to Forms

Forms are composed from blocks.

```text
Form
  └── Block
        └── Field
              └── Translation Key
```

A form may include:

* reusable global blocks;
* domain-specific blocks;
* form-specific blocks.

Example:

```yaml
form_id: TERR-002
title_key: form.TERR-002.title
blocks:
  - identity.basic
  - contact.main
  - territory.activity-details
  - territory.safety-requirements
  - emergency.contact
  - consent.territory-activity
  - documents.upload
  - review.submit
```

---

## 6. Block Categories

Blocks should be organized by category.

### 6.1 Identity Blocks

Used to identify the requester.

Examples:

```text
identity.basic
identity.legal
identity.preferred-name
identity.student
identity.employee
identity.external-partner
```

Typical fields:

```text
legal_family_name
legal_given_name
preferred_name
date_of_birth
student_id
employee_id
external_reference_id
```

---

### 6.2 Contact Blocks

Used to collect contact information.

Examples:

```text
contact.main
contact.mailing-address
contact.emergency
contact.parent-or-guardian
contact.community-organization
```

Typical fields:

```text
email_primary
email_secondary
phone_primary
phone_secondary
mailing_address
emergency_contact_name
emergency_contact_phone
```

---

### 6.3 Academic Blocks

Used for admission, registration, programs and academic pathways.

Examples:

```text
academic.program-choice
academic.term-selection
academic.previous-education
academic.recognition-of-experience
academic.course-selection
academic.academic-standing
```

Typical fields:

```text
program_code
term_code
previous_institution
previous_program
recognition_requested
course_code
academic_level
```

---

### 6.4 Language Blocks

Used to collect or manage language-related information.

Examples:

```text
language.profile
language.first-language
language.languages-used
language.support-needs
language.translation-request
language.interpretation-request
```

Typical fields:

```text
first_language
languages_spoken
languages_written
preferred_service_language
translation_required
interpretation_required
language_support_notes
```

Language-related fields may require additional review when they involve Indigenous-language terminology or culturally sensitive wording.

---

### 6.5 Community and Affiliation Blocks

Used to collect community, Nation or affiliation information.

Examples:

```text
community.affiliation
community.nation-declaration
community.organization
community.partner
```

Typical fields:

```text
nation_or_community
community_name
organization_name
role_in_community
affiliation_notes
```

These blocks are sensitive by default.

They must be reviewed for privacy, cultural safety and appropriate wording.

---

### 6.6 Consent Blocks

Used to capture authorization, consent or acknowledgement.

Examples:

```text
consent.general
consent.document-verification
consent.media-release
consent.recording
consent.data-sharing
consent.research-participation
consent.territory-activity
```

Typical fields:

```text
consent_given
consent_date
consent_scope
consent_limitations
signature_required
```

Consent blocks must be versioned carefully.

A submission must preserve the exact version of the consent text shown to the requester.

---

### 6.7 Document Blocks

Used to collect files or supporting documents.

Examples:

```text
documents.upload
documents.identity-proof
documents.transcript
documents.medical-note
documents.financial-proof
documents.permission-letter
documents.research-ethics
```

Typical fields:

```text
supporting_document
document_type
document_description
document_expiry_date
document_confidentiality
```

Document blocks may require special access controls and retention rules.

---

### 6.8 Territory and Safety Blocks

Used for territory-based activities, outdoor activities, supervised travel, safety, equipment and protocols.

Examples:

```text
territory.activity-details
territory.location
territory.transport
territory.safety-requirements
territory.equipment-checklist
territory.weather-readiness
territory.supervision
territory.protocol-awareness
```

Typical fields:

```text
activity_date
activity_location
activity_type
supervisor_name
equipment_required
emergency_plan
risk_acknowledgement
protocol_acknowledgement
```

These blocks may involve cultural, safety and institutional validation.

---

### 6.9 Health, Accessibility and Support Blocks

Used for support, accommodations and well-being services.

Examples:

```text
support.accessibility-needs
support.accommodation-request
support.health-disclosure
support.psychosocial-support
support.emergency-support
```

Typical fields:

```text
support_type
accommodation_requested
health_information_disclosed
supporting_document
preferred_contact_method
urgency_level
```

These blocks are sensitive by default.

Access should be restricted.

---

### 6.10 Financial Blocks

Used for bursaries, emergency aid, payments and financial declarations.

Examples:

```text
finance.bursary-request
finance.emergency-aid
finance.payment-information
finance.expense-reimbursement
finance.financial-declaration
```

Typical fields:

```text
aid_requested
amount_requested
financial_need_description
banking_information_required
expense_amount
receipt_upload
```

Financial blocks require auditability and access control.

---

### 6.11 Research and Ethics Blocks

Used for research requests, ethics review and consent.

Examples:

```text
research.project-summary
research.participant-consent
research.ethics-review
research.data-management
research.community-approval
research.knowledge-use
```

Typical fields:

```text
research_project_title
principal_investigator
research_purpose
participant_group
data_collection_method
ethics_approval_required
community_approval_required
```

Research blocks may require institutional, ethical and community validation.

---

### 6.12 Cultural Protocol Blocks

Used when a form involves protocols, Elders, knowledge holders, ceremonies, sensitive knowledge or cultural validation.

Examples:

```text
protocol.cultural-review
protocol.elder-involvement
protocol.knowledge-holder-permission
protocol.sensitive-knowledge
protocol.ceremony-request
protocol.recording-permission
```

Typical fields:

```text
protocol_type
knowledge_holder_name
permission_required
recording_allowed
sharing_limitations
cultural_restrictions
validation_committee_required
```

These blocks are sensitive by default.

They must not be published without human validation.

---

### 6.13 Review and Submission Blocks

Used at the end of a form.

Examples:

```text
review.summary
review.confirmation
review.submit
review.declaration
```

Typical fields:

```text
information_confirmed
declaration_accepted
submission_date
submitter_signature
```

Every official form should include a review or confirmation block.

---

## 7. Block Naming Rules

Block IDs must use lowercase kebab-case or dot notation.

Preferred pattern:

```text
category.name
```

Examples:

```text
identity.basic
contact.main
language.profile
documents.upload
consent.general
territory.safety-requirements
review.submit
```

Avoid:

```text
basicInfo
IdentityBlockFinal
form_section_1
ADM_identity_fields
bloc-identite-fr
```

Rules:

* block IDs are not translated;
* block IDs must be stable;
* block IDs should not include form codes unless the block is truly form-specific;
* block IDs should not include sensitive personal or cultural information;
* block IDs should describe the function of the block.

---

## 8. Block Types

KeyFlow supports three main block types.

### 8.1 Global Block

A global block can be reused across many domains.

Examples:

```text
identity.basic
contact.main
documents.upload
review.submit
```

### 8.2 Domain Block

A domain block is reusable inside one administrative domain.

Examples:

```text
admission.program-choice
territory.activity-details
finance.emergency-aid
research.ethics-review
```

### 8.3 Form-Specific Block

A form-specific block is used by one form only.

Example:

```text
adm-001.special-admission-context
```

Form-specific blocks should be used only when a reusable block is not appropriate.

---

## 9. Block Schema

A block should have a clear schema.

Example:

```yaml
block_id: identity.basic
version: "1.0"
type: global
status: active
title_key: block.identity.basic.title
description_key: block.identity.basic.description
sensitivity: normal

fields:
  - field_id: legal_family_name
    order: 1
    required: true

  - field_id: legal_given_name
    order: 2
    required: true

  - field_id: preferred_name
    order: 3
    required: false

  - field_id: date_of_birth
    order: 4
    required: true
```

---

## 10. Block Metadata

Each block should store metadata.

| Property          | Description                                |
| ----------------- | ------------------------------------------ |
| `block_id`        | Stable machine-readable block identifier.  |
| `version`         | Version of the block.                      |
| `type`            | `global`, `domain` or `form_specific`.     |
| `status`          | Lifecycle status.                          |
| `title_key`       | Translation key for the block title.       |
| `description_key` | Translation key for the block description. |
| `sensitivity`     | Sensitivity classification.                |
| `owner`           | Responsible role or unit.                  |
| `created_at`      | Creation timestamp.                        |
| `updated_at`      | Last update timestamp.                     |
| `deprecated_at`   | Deprecation timestamp, if applicable.      |

---

## 11. Block Lifecycle

Blocks have their own lifecycle.

```text
draft
→ in_review
→ validated
→ active
→ deprecated
→ archived
```

### 11.1 Draft

The block exists but is not ready for reuse.

### 11.2 In Review

The block is being reviewed for structure, terminology, validation rules or sensitivity.

### 11.3 Validated

The block has been approved for use.

### 11.4 Active

The block can be used in forms.

### 11.5 Deprecated

The block should no longer be used in new forms, but existing form versions may still reference it.

### 11.6 Archived

The block is retained for history and audit purposes.

---

## 12. Block Versioning

Blocks must be versioned.

A form version should reference a specific block version.

Example:

```yaml
form_id: ADM-001
version: "1.0"
blocks:
  - block_id: identity.basic
    block_version: "1.0"

  - block_id: contact.main
    block_version: "1.0"
```

If a block changes, KeyFlow should not silently alter already-published form versions.

Instead:

```text
identity.basic v1.0
identity.basic v1.1
identity.basic v2.0
```

Versioning rules:

* patch changes may fix typos or non-structural metadata;
* minor changes may add optional fields;
* major changes may add required fields, remove fields or change meaning;
* published forms should preserve the block version used at publication time.

---

## 13. Field Overrides

A form may override some block field settings without changing the original block.

Allowed overrides:

* required / optional;
* display condition;
* help text key;
* local order;
* local visibility;
* local validation message.

Example:

```yaml
blocks:
  - block_id: contact.main
    block_version: "1.0"
    overrides:
      email_primary:
        required: true
      phone_primary:
        required: false
```

Not allowed without creating a new field or block version:

* changing the meaning of a field;
* changing a field ID;
* changing data sensitivity;
* changing the canonical data type.

---

## 14. Conditional Blocks

Blocks may appear only when conditions are met.

Example:

```yaml
blocks:
  - block_id: support.accommodation-request
    condition:
      field_id: accommodation_requested
      equals: true
```

Conditional logic should be explicit and machine-readable.

Avoid hiding essential consent, safety or legal information behind fragile UI-only logic.

---

## 15. Sensitive Blocks

Some blocks are sensitive by default.

Examples:

```text
community.nation-declaration
language.profile
support.health-disclosure
support.accommodation-request
protocol.sensitive-knowledge
research.participant-consent
finance.financial-declaration
```

Sensitive blocks require:

* explicit classification;
* restricted access;
* audit logging;
* careful translation;
* human validation before publication;
* appropriate retention rules.

Sensitive block metadata example:

```yaml
block_id: protocol.sensitive-knowledge
sensitivity: sensitive_knowledge
requires_human_validation: true
requires_cultural_validation: true
publication_allowed_without_validation: false
```

---

## 16. Translation Behavior

Blocks do not store translated labels directly.

They store translation keys.

Example:

```yaml
block_id: identity.basic
title_key: block.identity.basic.title
description_key: block.identity.basic.description
fields:
  - field_id: legal_family_name
    label_key: field.legal_family_name.label
```

The Lexicon resolves the translation keys for each language.

This allows one block to be rendered in multiple languages without duplicating the block structure.

---

## 17. AI-Generated Blocks

AI may suggest new blocks.

However, AI-generated blocks must start as drafts.

Default AI status:

```yaml
ai:
  generated: true
  status: machine_generated
  requires_human_validation: true
```

AI may suggest:

* block names;
* fields;
* descriptions;
* help text;
* translation keys;
* validation rules;
* example usage.

AI must not independently validate:

* Indigenous-language terminology;
* culturally sensitive content;
* consent language;
* legal commitments;
* privacy classification;
* publication readiness.

---

## 18. Block Blueprint

A block can be defined through a KeyFlow Block Blueprint.

Example:

```yaml
blueprint_version: "1.0"
kind: block

block:
  id: identity.basic
  type: global
  status: draft
  title_key: block.identity.basic.title
  description_key: block.identity.basic.description
  sensitivity: normal

fields:
  - id: legal_family_name
    type: text
    required: true
    label_key: field.legal_family_name.label

  - id: legal_given_name
    type: text
    required: true
    label_key: field.legal_given_name.label

  - id: preferred_name
    type: text
    required: false
    label_key: field.preferred_name.label

  - id: date_of_birth
    type: date
    required: true
    label_key: field.date_of_birth.label
```

A Block Blueprint is declarative.

It tells KeyFlow what to build.

It does not execute code.

---

## 19. Block Composition Rules

When composing forms from blocks, apply these rules:

1. Use existing global blocks first.
2. Use domain blocks when global blocks are too generic.
3. Create form-specific blocks only when reuse is unlikely.
4. Do not duplicate fields already available in another block.
5. Do not change field meaning through local overrides.
6. Keep sensitive blocks separate from ordinary administrative blocks.
7. Preserve block versions in published forms.
8. Require validation before publishing blocks with sensitive content.
9. Use translation keys instead of hardcoded labels.
10. Keep block order explicit.

---

## 20. Recommended Initial Block Library

The first version of KeyFlow should include these blocks.

### Global Blocks

```text
identity.basic
contact.main
documents.upload
consent.general
review.submit
```

### Academic Blocks

```text
academic.program-choice
academic.term-selection
academic.previous-education
academic.recognition-of-experience
```

### Language Blocks

```text
language.profile
language.support-needs
language.translation-request
```

### Community Blocks

```text
community.nation-declaration
community.organization-affiliation
```

### Territory Blocks

```text
territory.activity-details
territory.safety-requirements
territory.transport
emergency.contact
```

### Cultural Protocol Blocks

```text
protocol.cultural-review
protocol.knowledge-holder-permission
protocol.sensitive-knowledge
```

### Support Blocks

```text
support.accommodation-request
support.health-disclosure
support.psychosocial-support
```

### Finance Blocks

```text
finance.bursary-request
finance.emergency-aid
finance.expense-reimbursement
```

---

## 21. Example: `identity.basic`

```yaml
block_id: identity.basic
version: "1.0"
type: global
status: active
title_key: block.identity.basic.title
description_key: block.identity.basic.description
sensitivity: personal_identity

fields:
  - field_id: legal_family_name
    order: 1
    required: true

  - field_id: legal_given_name
    order: 2
    required: true

  - field_id: preferred_name
    order: 3
    required: false

  - field_id: date_of_birth
    order: 4
    required: true
```

---

## 22. Example: `contact.main`

```yaml
block_id: contact.main
version: "1.0"
type: global
status: active
title_key: block.contact.main.title
description_key: block.contact.main.description
sensitivity: contact_information

fields:
  - field_id: email_primary
    order: 1
    required: true

  - field_id: phone_primary
    order: 2
    required: false

  - field_id: mailing_address
    order: 3
    required: false
```

---

## 23. Example: `language.profile`

```yaml
block_id: language.profile
version: "1.0"
type: global
status: in_review
title_key: block.language.profile.title
description_key: block.language.profile.description
sensitivity: language_profile
requires_human_validation: true

fields:
  - field_id: first_language
    order: 1
    required: false

  - field_id: languages_spoken
    order: 2
    required: false

  - field_id: languages_written
    order: 3
    required: false

  - field_id: preferred_service_language
    order: 4
    required: true

  - field_id: language_support_requested
    order: 5
    required: false
```

---

## 24. Example: `review.submit`

```yaml
block_id: review.submit
version: "1.0"
type: global
status: active
title_key: block.review.submit.title
description_key: block.review.submit.description
sensitivity: normal

fields:
  - field_id: information_confirmed
    order: 1
    required: true

  - field_id: declaration_accepted
    order: 2
    required: true

  - field_id: submission_signature
    order: 3
    required: false
```

---

## 25. Validation Rules

Before a block can become active, KeyFlow must validate:

* block ID format;
* block uniqueness;
* field ID existence;
* field order;
* translation key presence;
* sensitivity classification;
* required validation status;
* owner assignment;
* version number;
* lifecycle status;
* publication readiness.

Validation result example:

```yaml
valid: false
errors:
  - code: missing_translation_key
    path: fields[2].label_key
    message: Missing label key for preferred_service_language.

warnings:
  - code: sensitive_block_requires_review
    path: block.sensitivity
    message: This block requires human validation before publication.
```

---

## 26. Publishing Behavior

The Publishing Engine renders blocks differently depending on the target.

Targets may include:

```text
web_form
google_forms
pdf
printable_html
json_schema
portal_form
api_package
```

A block must not depend on a specific publishing target.

The same block should be renderable to:

* a web form section;
* a Google Forms section;
* a PDF section;
* a JSON Schema fragment.

---

## 27. API Expectations

The Block Library should support these operations.

```http
GET /blocks
GET /blocks/{block_id}
POST /blocks
POST /blocks/{block_id}/versions
PATCH /blocks/{block_id}
POST /blocks/{block_id}/validate
POST /blocks/{block_id}/deprecate
GET /blocks/{block_id}/usage
```

Expected capabilities:

* list all blocks;
* filter blocks by category, type, status or sensitivity;
* inspect block usage across forms;
* create a new block;
* create a new block version;
* validate a block;
* deprecate a block;
* archive a block.

---

## 28. Block Usage Tracking

KeyFlow should track where each block is used.

Example:

```yaml
block_id: identity.basic
used_by:
  - form_id: ADM-001
    form_version: "1.0"

  - form_id: REG-002
    form_version: "1.2"

  - form_id: FIN-004
    form_version: "1.0"
```

Before changing or deprecating a block, KeyFlow should show affected forms.

---

## 29. Block Governance

Each block should have an owner.

Examples:

| Block                           | Owner                                          |
| ------------------------------- | ---------------------------------------------- |
| `identity.basic`                | Registrar                                      |
| `contact.main`                  | Registrar                                      |
| `language.profile`              | Language Services                              |
| `community.nation-declaration`  | Institutional Governance / Cultural Validation |
| `territory.safety-requirements` | Territory Activities / Safety                  |
| `consent.general`               | Legal / Privacy                                |
| `support.accommodation-request` | Accessibility Services                         |

Ownership does not mean exclusive control.

It means responsibility for review, updates and validation.

---

## 30. Design Checklist

Use this checklist before creating a new block.

```text
Does an equivalent block already exist?
Can this be a domain block instead of a form-specific block?
Are the field IDs stable?
Are the labels stored as translation keys?
Is the sensitivity classification correct?
Does this block require human validation?
Does this block require cultural validation?
Does this block require legal or privacy review?
Can this block be rendered in web, PDF and Google Forms?
Is the lifecycle status correct?
Is the owner assigned?
```

---

## 31. Non-Negotiable Rules

```text
Never duplicate common fields across forms.
Never translate block IDs.
Never use Google Forms as the source of truth for a block.
Never publish a sensitive block without validation.
Never change the meaning of a field through a block override.
Never modify a published block version silently.
Never execute AI-generated code to create blocks.
Never store personal or cultural meaning inside the block ID.
```

---

## 32. Summary

The Block Library is one of the core domain modules of KeyFlow.

It allows KeyFlow to:

* build forms faster;
* reduce duplicated work;
* enforce consistent field definitions;
* support multilingual publishing;
* manage sensitive content safely;
* version shared form structures;
* connect forms to workflows without rebuilding everything from scratch.

The Block Library turns repeated form sections into official, reusable institutional components.


