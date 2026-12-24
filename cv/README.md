# CV sources (LaTeX → PDF)

Bilingual CVs for the portfolio download buttons (Hero, Contact, Footer).

| Source      | Output served to visitors |
| ----------- | ------------------------- |
| `cv-en.tex` | `../public/resume-en.pdf` |
| `cv-fr.tex` | `../public/resume-fr.pdf` |

Locale resolution lives in [`src/server/resume.ts`](../src/server/resume.ts).

## Positioning

- **Headline:** Senior Backend Engineer, Payments & Banking | Java · Spring Boot · Kafka · PostgreSQL · Oracle · AWS · Docker
- **Tone:** senior through scope and impact (ownership, API contracts, production reliability) — not a fake “Architect” title
- **Audience:** ATS parsers, recruiters, founders/CTOs seeking payment & banking backend partners
- **Collaboration signal:** freelance delivery, contract engineering, technical & architecture review (aligned with portfolio engagements)
- **Career arc:** Backend Engineer → Senior Backend Engineer on current banking platforms role
- **Roles, companies, dates:** must match `/experience` and LinkedIn exactly (Synapse Groupe, ENG Technologie Groupe, Mafalia, SarayaTech Senegal)
- **Stack:** split “Used in my roles” vs “Used in my products and labs”, same lists as the site

## Content guidelines (ATS + marketable)

- Single-column layout, standard section titles, plain-text skills/keywords
- Bullets: ownership verb + context + measurable outcome when known from the portfolio
- Keep metrics honest and sourced from the owner's LinkedIn profile (11+ BoA subsidiaries via Synapse, ~50K tx/day and ~30% fewer incidents at Synapse, ~10K tx/day at ENG, ~30% faster APIs at Mafalia). Wave / Orange Money only — no Free Money or Kubernetes production claims.
- Projects (aligned with portfolio): Ecom 360 PME, Double-Entry Ledger
  Platform, Payment Platform Disaster Lab, Unified Mobile Money SDK
- Gateway / multi-entity API patterns stay in Synapse experience bullets
- Frontend is secondary (“Also”) — do not lead with Angular / React
- No decorative icons, multi-column layouts, or invented metrics
- Keep metrics honest with the site (e.g. Ecom **10+** merchants live —
  not inflated counts)
- Target **1–2 A4 pages**

## Rebuild

Requires [tectonic](https://tectonic-typesetting.github.io/):

```bash
brew install tectonic   # once
npm run cv:build        # one-shot → public/resume-*.pdf
npm run cv:watch        # rebuild when any cv/*.tex changes
```

Commit updated `public/resume-*.pdf` after a rebuild so Vercel serves them.
Do not compile LaTeX on Vercel.

Do not commit intermediate `.aux` / `.log` / `.out` files.
