# Job Ingestion

## MVP 2 Scope

MVP 2 supports manual job input only.

Supported fields:

- company name
- job title
- job URL
- location
- employment type
- posting text or job description
- source platform
- status
- optional application tracking record

No AI extraction, browser automation, job scraping, or automatic applying is in
scope for MVP 2.

## Sources

- Manual paste
- User-entered job URL
- Future platform integrations

## Manual Pipeline

Manual Input -> Validation -> Company Record -> Job Record -> Optional
Application Tracking Record

## Future Pipeline

Raw Input -> Extraction -> Validation -> Normalization -> Database

The future extraction step belongs to MVP 3 or later. The database tables added
for MVP 2 are structured so extraction can populate the same `jobs` and
`applications` records later without changing ownership rules.
