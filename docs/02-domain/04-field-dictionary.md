# Field Dictionary

The Field Dictionary defines the canonical fields used across KeyFlow.

It is the shared registry of stable field IDs, field metadata, validation rules, sensitivity classifications and translation keys. Its purpose is to prevent duplicate fields, inconsistent naming, unsafe data handling and uncontrolled form drift.

The Field Dictionary is part of the KeyFlow domain model. It is not a translation table, not a UI configuration file and not a Google Forms schema.

---

## 1. Purpose

The Field Dictionary exists to make sure that the same institutional concept is represented by the same field everywhere.

For example, the system should not contain separate fields such as:

```text
student_name
applicant_name
full_name
name
person_name
```

if they are being used inconsistently to capture the same or overlapping information.

Instead, KeyFlow should define clear canonical fields such as:

```text
legal_family_name
legal_given_name
preferred_name
```

This allows forms, workflows, translations, reports and integrations to use a common vocabulary.

---

## 2. Core Principle

A field is identified by its stable `field_id`.

A field label is not the field.

A translation is not the field.

A Google Forms question is not the field.

A PDF input box is not the field.

The field is the canonical data concept inside KeyFlow.

```text
field_id = stable internal identity
label_key = user-facing label through the Lexicon
validation = rules for accepted values
sensitivity = data classification
usage = where and how the field may be used
```

---

## 3. Field Dictionary Responsibilities

The Field Dictionary is responsible for:

- defining stable field IDs;
- describing each field;
- assigning field types;
- linking fields to translation keys;
- defining validation rules;
- identifying sensitive fields;
- avoiding duplicate fields;
- documenting field ownership;
- supporting reusable blocks;
- supporting Form Blueprints;
- supporting publication adapters;
- supporting reporting and integrations.

The Field Dictionary does not store user submissions.

Submissions are stored by the Response Hub.

---

## 4. Field vs Label vs Translation

These concepts must remain separate.

| Concept | Example | Responsibility |
|---|---|---|
| Field ID | `date_of_birth` | Stable machine-readable identity |
| Label key | `field.date_of_birth.label` | Link to the Lexicon |
| French label | `Date de naissance` | User-facing text |
| English label | `Date of birth` | User-facing text |
| Help text key | `field.date_of_birth.help` | Optional guidance |
| Validation rule | `date_past` | Accepted value rule |

This separation allows KeyFlow to change labels and translations without changing the meaning of the field.

---

## 5. Field ID Rules

Field IDs must be:

- lowercase;
- English-based;
- stable over time;
- written in `snake_case`;
- machine-readable;
- not translated;
- not personally identifying;
- not culturally sensitive by themselves;
- reusable across forms when the data concept is the same.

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

## 6. Field Record

A field record defines the canonical metadata for a field.

Recommended structure:

```yaml
field_id: legal_family_name
type: text
label_key: field.legal_family_name.label
help_key: field.legal_family_name.help
description: Legal family name of the person, as shown on official documents.
required_by_default: true
sensitivity: personal_identity
owner: registry
status: active
version: 1
```

---

## 7. Required Field Attributes

Every field must define these attributes.

| Attribute | Required | Description |
|---|---:|---|
| `field_id` | Yes | Stable machine-readable field identifier |
| `type` | Yes | Canonical field type |
| `label_key` | Yes | Translation key for the visible label |
| `description` | Yes | Internal description of the data concept |
| `sensitivity` | Yes | Data sensitivity classification |
| `status` | Yes | Field lifecycle status |
| `owner` | Yes | Domain or team responsible for the field |
| `required_by_default` | Yes | Whether the field is normally required |
| `version` | Yes | Field definition version |

---

## 8. Optional Field Attributes

Fields may also define these attributes.

| Attribute | Description |
|---|---|
| `help_key` | Translation key for help text |
| `placeholder_key` | Translation key for placeholder text |
| `validation_rules` | List of validation rules |
| `option_set_id` | Linked option set for select fields |
| `format` | Expected data format |
| `min_length` | Minimum text length |
| `max_length` | Maximum text length |
| `min_value` | Minimum numeric value |
| `max_value` | Maximum numeric value |
| `regex` | Pattern constraint |
| `default_value` | Default value if applicable |
| `examples` | Internal examples |
| `deprecated_by` | Replacement field ID if deprecated |
| `allowed_contexts` | Domains or blocks where the field may be used |
| `restricted_contexts` | Domains or blocks where the field must not be used |
| `notes` | Internal implementation notes |

---

## 9. Canonical Field Types

KeyFlow uses canonical field types independent from any publishing target.

| Type | Description |
|---|---|
| `text` | Short text input |
| `textarea` | Long text input |
| `email` | Email address |
| `phone` | Phone number |
| `date` | Calendar date |
| `datetime` | Date and time |
| `number` | Numeric value |
| `integer` | Whole number |
| `boolean` | True / false |
| `select` | Single choice from options |
| `multi_select` | Multiple choices from options |
| `radio` | Single visible choice |
| `checkbox` | Single checkbox |
| `checkbox_group` | Multiple checkboxes |
| `file` | File upload |
| `signature` | Signature capture or confirmation |
| `consent` | Explicit consent statement |
| `computed` | System-computed field |
| `hidden` | Hidden technical field |
| `display` | Display-only content |

Adapters translate these canonical field types into target-specific components.

For example, the Google Forms adapter may translate:

```text
text → TextItem
textarea → ParagraphTextItem
select → ListItem
radio → MultipleChoiceItem
checkbox_group → CheckboxItem
```

The internal field type remains independent from Google Forms.

---

## 10. Field Lifecycle Statuses

Fields use the following lifecycle statuses.

```text
draft
active
deprecated
retired
blocked
```

| Status | Meaning |
|---|---|
| `draft` | Proposed but not yet approved |
| `active` | Approved for use |
| `deprecated` | Still supported but should not be used in new forms |
| `retired` | No longer used, kept for historical submissions |
| `blocked` | Must not be used |

A field should not be deleted if it has been used in published forms or submissions.

Use deprecation instead.

---

## 11. Sensitivity Classification

Every field must have a sensitivity classification.

Canonical categories:

```text
non_sensitive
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
technical_metadata
```

Examples:

| Field ID | Sensitivity |
|---|---|
| `legal_family_name` | `personal_identity` |
| `email_primary` | `contact_information` |
| `nation_or_community` | `community_affiliation` |
| `language_first` | `language_profile` |
| `accessibility_need_description` | `accessibility_accommodation` |
| `medical_condition_description` | `health_information` |
| `cultural_protocol_notes` | `cultural_protocol` |
| `supporting_document` | `attachment` |

Sensitive classifications affect:

- access control;
- audit logging;
- export permissions;
- retention rules;
- AI usage;
- validation requirements;
- reporting visibility.

---

## 12. Sensitive Field Rules

Sensitive fields must follow stricter rules.

```text
Sensitive fields require explicit classification.
Sensitive fields require access control.
Sensitive fields require audit logging.
Sensitive fields must not be exposed to translators by default.
Sensitive fields must not be used for analytics unless approved.
Sensitive fields must not be embedded in visible identifiers.
Sensitive fields must not be sent to AI unless policy allows it.
```

Examples of unsafe visible IDs:

```text
ADM-INNU-F-2026-001
HEALTH-DIAGNOSIS-REQ-003
MINOR-COMMUNITY-X-2026
```

Examples of safer identifiers:

```text
SUB-2026-000001
ADM-2026-000458
REQ-2026-009231
```

---

## 13. Required by Default vs Required in a Form

The Field Dictionary may define whether a field is normally required.

However, a specific form or block may override this rule.

Example:

```yaml
field_id: email_primary
required_by_default: true
```

A Form Blueprint may still define:

```yaml
fields:
  - id: email_primary
    required: false
```

if the specific form context justifies the override.

Overrides should be visible in review.

---

## 14. Field Ownership

Every field must have an owner.

The owner is responsible for:

- approving the field definition;
- resolving duplicates;
- approving changes;
- defining validation expectations;
- confirming sensitivity classification;
- approving deprecation.

Example owners:

```text
admissions
registry
student_services
language_services
finance
health_and_wellness
territory_programs
research_ethics
human_resources
information_security
```

---

## 15. Field Options

Select, radio, checkbox and multi-select fields should reference option sets.

Do not hardcode translated options directly into forms.

Example:

```yaml
field_id: requested_term
type: select
label_key: field.requested_term.label
option_set_id: academic_terms
```

Option set:

```yaml
option_set_id: academic_terms
options:
  - option_id: fall
    label_key: option.term.fall.label
  - option_id: winter
    label_key: option.term.winter.label
  - option_id: summer
    label_key: option.term.summer.label
```

This allows the same options to be reused and translated consistently.

---

## 16. Translation Key Pattern

Field translation keys should follow this pattern.

```text
field.{field_id}.label
field.{field_id}.help
field.{field_id}.placeholder
field.{field_id}.description
```

Examples:

```text
field.legal_family_name.label
field.legal_family_name.help
field.date_of_birth.label
field.date_of_birth.help
field.nation_or_community.label
field.nation_or_community.help
```

The Field Dictionary stores the key.

The Lexicon stores the translated values.

---

## 17. Field Definition Example

```yaml
field_id: nation_or_community
type: text
label_key: field.nation_or_community.label
help_key: field.nation_or_community.help
description: Voluntary declaration of Nation, community or affiliation when relevant to the form.
required_by_default: false
sensitivity: community_affiliation
owner: admissions
status: active
version: 1
validation_rules:
  - free_text_allowed
  - voluntary_disclosure
allowed_contexts:
  - admissions
  - student_support
  - cultural_protocols
notes: >
  This field must be used carefully. It should not be required unless the form
  has a clear institutional, legal or cultural reason to collect it.
```

---

## 18. Field Use in a Block

Fields are usually used through reusable blocks.

Example:

```yaml
block_id: identity.basic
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

The block controls ordering and local requiredness.

The Field Dictionary controls canonical meaning.

---

## 19. Field Use in a Form Blueprint

A Form Blueprint may reference existing fields directly or through blocks.

Preferred approach:

```yaml
blocks:
  - id: identity.basic
    reuse_existing: true
```

Direct field use is allowed when the field is specific to the form.

```yaml
fields:
  - id: requested_program
    type: select
    label_key: field.requested_program.label
    option_set_id: program_catalog
    required: true
```

If the field does not exist, the Blueprint must explicitly request creation.

```yaml
fields:
  - id: previous_territory_experience
    create_if_missing: true
    type: textarea
    label_key: field.previous_territory_experience.label
    sensitivity: cultural_protocol
```

---

## 20. Duplicate Field Detection

KeyFlow should warn users when a new field appears similar to an existing field.

Example:

```yaml
proposed_field_id: applicant_email
similar_existing_fields:
  - email_primary
  - email_personal
  - email_institutional
```

Possible actions:

```text
use_existing_field
create_new_field
rename_proposed_field
send_to_field_manager
```

The default should be to reuse existing fields when the meaning is the same.

---

## 21. Field Change Rules

Field definitions can change, but changes must be controlled.

Safe changes:

- correcting internal description;
- adding help text key;
- adding allowed contexts;
- adding validation documentation;
- marking field as sensitive if needed.

Risky changes:

- changing field type;
- changing meaning;
- changing sensitivity downward;
- changing option set;
- changing validation rules for an active form;
- renaming field ID.

Usually forbidden:

- reusing a field ID for a different meaning;
- deleting a field used in submissions;
- translating a field ID;
- embedding personal or cultural information in the field ID.

---

## 22. Versioning

Field definitions are versioned.

A field version changes when the field definition changes in a way that affects form behavior, validation, sensitivity or interpretation.

Example:

```yaml
field_id: consent_given
version: 2
change_reason: Added explicit consent type metadata.
```

A Form Version should reference the field version it was compiled with.

This allows historical submissions to remain interpretable.

---

## 23. Deprecation

When a field is no longer recommended, mark it as deprecated.

Example:

```yaml
field_id: full_name
status: deprecated
deprecated_by:
  - legal_family_name
  - legal_given_name
reason: Full name is ambiguous and hard to process reliably.
```

Deprecated fields may remain available for old forms and historical submissions.

They should not be used in new Form Blueprints.

---

## 24. Validation Rules

Validation rules may be simple or structured.

Simple example:

```yaml
validation_rules:
  - required
  - email_format
```

Structured example:

```yaml
validation_rules:
  - rule: min_length
    value: 2
  - rule: max_length
    value: 120
```

Common validation rules:

```text
required
email_format
phone_format
date_past
date_future
date_range
min_length
max_length
min_value
max_value
integer_only
file_type_allowed
file_size_limit
voluntary_disclosure
consent_required
```

Validation rules should be target-independent.

Adapters translate them into the closest supported behavior for each publishing target.

---

## 25. AI Use with Field Definitions

AI may help propose fields, labels, descriptions and option sets.

AI-generated field suggestions must be treated as draft.

AI must not directly create active fields without validation.

AI must not decide sensitivity classifications without review.

AI must not validate Indigenous-language labels, cultural terms, consent language or official terminology.

Recommended AI output status:

```yaml
status: draft
generated_by: ai
review_required: true
```

---

## 26. Field Dictionary Review Flow

Recommended review flow:

```text
proposed
→ duplicate check
→ owner review
→ sensitivity review
→ lexicon key generation
→ validation rule review
→ active
```

For sensitive fields:

```text
proposed
→ duplicate check
→ owner review
→ sensitivity review
→ cultural/legal/privacy review
→ lexicon key generation
→ active
```

---

## 27. Access Control

Recommended access rules:

| Role | Permissions |
|---|---|
| `system_admin` | Manage all fields |
| `field_manager` | Create and update field definitions |
| `form_owner` | Request new fields and use approved fields |
| `translator` | View label keys and translation context only |
| `language_validator` | Review translated labels and help text |
| `cultural_validator` | Review sensitive cultural fields |
| `submission_agent` | View submitted values only when authorized |
| `auditor` | View field history and change records |

Translators should not need access to submitted personal data.

---

## 28. Audit Requirements

The following actions must be audited:

- field created;
- field activated;
- field deprecated;
- field retired;
- field sensitivity changed;
- field owner changed;
- field type changed;
- validation rules changed;
- option set changed;
- field used in a published form;
- field removed from a draft form;
- duplicate warning overridden.

Audit events should include:

```text
actor
action
field_id
previous_value
new_value
timestamp
reason
source
```

---

## 29. Reporting and Analytics

The Field Dictionary supports reporting by providing stable field IDs.

Reports should reference field IDs, not labels.

Good:

```sql
SELECT value
FROM submission_values
WHERE field_id = 'program_code';
```

Bad:

```sql
SELECT value
FROM submission_values
WHERE label = 'Programme demandé';
```

Labels change across languages.

Field IDs remain stable.

---

## 30. Import and Export

The Field Dictionary should support import and export formats.

Recommended formats:

```text
YAML
JSON
CSV
```

CSV is useful for review.

YAML and JSON are better for version-controlled definitions.

Example CSV columns:

```text
field_id,type,label_key,help_key,description,sensitivity,owner,status,version
```

---

## 31. Example Field Dictionary File

Example file:

```yaml
fields:
  - field_id: legal_family_name
    type: text
    label_key: field.legal_family_name.label
    help_key: field.legal_family_name.help
    description: Legal family name of the person.
    required_by_default: true
    sensitivity: personal_identity
    owner: registry
    status: active
    version: 1

  - field_id: preferred_name
    type: text
    label_key: field.preferred_name.label
    help_key: field.preferred_name.help
    description: Name the person prefers to use in daily interactions.
    required_by_default: false
    sensitivity: personal_identity
    owner: registry
    status: active
    version: 1

  - field_id: language_first
    type: select
    label_key: field.language_first.label
    help_key: field.language_first.help
    description: First language declared by the person.
    required_by_default: false
    sensitivity: language_profile
    owner: language_services
    status: active
    version: 1
    option_set_id: languages
```

---

## 32. Minimal Initial Field Set

The initial MVP should define a small set of stable fields.

### Identity

```text
legal_family_name
legal_given_name
preferred_name
date_of_birth
student_id
```

### Contact

```text
email_primary
email_institutional
phone_primary
mailing_address
```

### Language Profile

```text
language_first
language_preferred_communication
language_support_requested
```

### Admission

```text
requested_program
requested_term
admission_pathway
previous_education_summary
```

### Community and Affiliation

```text
nation_or_community
community_affiliation_notes
```

### Documents

```text
supporting_document
document_type
document_description
```

### Consent

```text
consent_given
consent_given_at
consent_scope
```

### Workflow Metadata

```text
submission_id
form_id
form_version
submission_language
submission_status
submitted_at
```

---

## 33. Relationship to the Lexicon

The Field Dictionary defines the keys.

The Lexicon defines the values.

Example Field Dictionary entry:

```yaml
field_id: email_primary
label_key: field.email_primary.label
help_key: field.email_primary.help
```

Example Lexicon entries:

```yaml
field.email_primary.label:
  fr: Adresse courriel principale
  en: Primary email address
  status_fr: validated
  status_en: validated

field.email_primary.help:
  fr: Utilisez l’adresse courriel où nous pouvons vous joindre.
  en: Use the email address where we can reach you.
  status_fr: validated
  status_en: validated
```

---

## 34. Relationship to Form Blueprints

A Form Blueprint may define new fields, but KeyFlow must validate them against the Field Dictionary.

The validation process should check:

```text
Does the field already exist?
Is the field ID valid?
Is the field type supported?
Is the sensitivity classification present?
Are translation keys present?
Is the owner defined?
Is the field allowed in this context?
Does it require human validation?
```

Blueprint import should never activate new fields automatically when the field is sensitive.

---

## 35. Relationship to Publishing Adapters

Publishing adapters must not invent field meanings.

Adapters may transform presentation.

Adapters may not transform identity.

Example:

```text
field_id: date_of_birth
```

may become:

```text
Google Forms item title: Date of birth
HTML input name: date_of_birth
PDF field name: date_of_birth
```

but the canonical identity remains:

```text
date_of_birth
```

---

## 36. Non-Negotiable Rules

```text
Never translate field IDs.
Never reuse a field ID for a different meaning.
Never delete a field used by published forms.
Never store sensitive meaning inside visible IDs.
Never treat labels as data identifiers.
Never let Google Forms define the canonical field model.
Never activate AI-generated fields without review.
Never expose sensitive field values to translators by default.
```

---

## 37. Open Questions

These questions should be resolved before v1.

1. Which team owns the global Field Dictionary?
2. Who can approve new sensitive fields?
3. Which fields are mandatory across all institutional forms?
4. Which fields require privacy review?
5. Which fields require cultural validation?
6. Should field definitions be stored only in PostgreSQL or also versioned as YAML?
7. How should field deprecation affect active Form Blueprints?
8. How should legacy Google Forms be mapped into the Field Dictionary?
9. Which reports are allowed to use sensitive field categories?
10. Which fields must never be sent to AI services?

---

## 38. Summary

The Field Dictionary is the canonical registry of KeyFlow fields.

It ensures that forms, blocks, workflows, translations, submissions and integrations share the same internal data vocabulary.

The key rule is simple:

> Labels can change. Translations can change. Publishing targets can change. Field IDs must remain stable.
