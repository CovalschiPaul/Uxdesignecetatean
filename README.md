# eCetățean România — Public Services UX Concept

An early UX/UI concept exploring how Romanian citizens might discover common public services and review the status of appointments, document requests and payments from one place.

**Project type:** self-directed interface concept / front-end prototype  
**Status:** exploratory design, not a production service  
**Interface language:** Romanian  
**Original design file:** [Open the Figma design](https://www.figma.com/design/WbfbftjK88qqE5o0cq3e1O/Design-eCet%C4%83%C8%9Bean-Rom%C3%A2nia-Homepage)

> This is not an official Romanian government website. It has no government affiliation, authentication, payment processing, appointment booking or connection to public-sector systems. Names, dashboard records, dates and service examples are illustrative sample content.

## The problem explored

Public-service tasks can be difficult to navigate when information is spread across different institutions and websites. This concept explores a citizen-facing starting point that groups common tasks into a clearer, more approachable interface.

The prototype focuses on three questions:

1. Can a citizen quickly recognise the service they need?
2. Can frequent tasks be surfaced without forcing users to understand government department structures first?
3. Can the status of appointments and document requests be communicated in a way that is easy to scan?

This is a design exploration, not a claim that one portal could replace the systems of individual public institutions.

## Design decisions

### 1. Start with tasks, not institutions

The hero area leads with a plain-language search prompt and examples such as passport appointments, tax payments and birth certificates. The intention is to help visitors begin with what they need to do, rather than knowing which authority is responsible.

### 2. Make common services scannable

The quick-services section groups six familiar task categories: identity cards, passports, driving licences, local taxes, certificates and public-issue reports. Each card uses a short description and a distinct icon to support recognition and scanning.

### 3. Separate discovery from account management

The landing page introduces the service categories first. A separate citizen-dashboard preview then shows how appointments, requests, notifications and documents could be organised after sign-in. This creates a simple mental model: find a service first, manage its progress in one place later.

### 4. Use familiar status patterns

The dashboard uses labels, dates, progress indicators and notification summaries to make the state of a request visible without opening every item. The examples are static mock data; they demonstrate information hierarchy, not a working case-management system.

### 5. Keep the interface approachable

The current visual direction uses a restrained blue-led palette, white content surfaces, rounded cards, familiar line icons and generous spacing. These choices aim to make a dense subject feel more approachable and keep the main actions visually distinct.

## What's in the prototype

| Area | What it explores |
| --- | --- |
| Header and navigation | Brand recognition, section navigation and account entry point |
| Hero and search | Task-first entry point and popular search examples |
| Quick services | Six common public-service categories |
| Feature overview | Appointments, digital documents, payments and request tracking |
| Citizen dashboard | Appointment cards, request progress, notifications and document list |
| Footer | Supporting navigation and project context |

## Dependency security note

The current dependency installation reports three high-severity npm audit advisories. This repository is an exploratory UX prototype, not a production service. Review the advisory details with `npm audit` before deployment beyond a portfolio preview; do not apply `npm audit fix --force` without checking compatibility.

## Current limitations

This repository contains a front-end concept exported from Figma Make. It should be assessed as an interface exploration, not as a finished public-service product.

- No backend, API, database or government-system integration.
- No real account creation, sign-in or identity verification.
- Service search filters the six illustrative categories, popular searches prefill the query, and selecting a category reveals a non-transactional information panel. Account actions, payments, downloads and notifications remain visual demonstrations; they do not complete real transactions.
- Dashboard content is hard-coded sample data and is not connected to a user.
- No user interviews, usability study, accessibility audit or measured outcome is documented in this project.
- The interface has not been validated against the requirements of a specific Romanian public institution.

The next meaningful design iteration would test the main task paths with Romanian citizens, validate the language and service taxonomy, and review accessibility before adding functionality. A [task-based validation plan](docs/UX-VALIDATION.md) is included; it is a plan, not a record of completed research.

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Radix UI / shadcn-style components
- Lucide icons

## Hosted preview

A GitHub Pages deployment workflow is configured. Before running it, open **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**, then run **Deploy UX concept to GitHub Pages** from the Actions tab. The Vite build uses the repository subpath. Confirm the first successful deployment before sharing the preview link.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

## Project structure

- `src/app/App.tsx` — page composition
- `src/app/components/Header.tsx` — navigation and account entry point
- `src/app/components/Hero.tsx` — task-first introduction and search
- `src/app/components/QuickServices.tsx` — service-category cards
- `src/app/components/Features.tsx` — capability overview
- `src/app/components/CitizenDashboard.tsx` — illustrative signed-in dashboard
- `src/app/components/Footer.tsx` — supporting navigation and concept disclaimer
- `src/styles/` — global styles and design tokens

## Attribution

This Figma Make export includes components from [shadcn/ui](https://ui.shadcn.com/) and photography from [Unsplash](https://unsplash.com/). See [ATTRIBUTIONS.md](./ATTRIBUTIONS.md) for the original attribution notes.

---

**Portfolio note:** This is an earlier self-directed UX concept. It is included to show exploration of information architecture, service discovery and dashboard layout—not to imply production deployment, official government affiliation or validated user outcomes.
