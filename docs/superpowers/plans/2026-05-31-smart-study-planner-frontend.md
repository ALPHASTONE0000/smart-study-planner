# Smart Study Planner Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete production-quality static frontend for Smart Study Planner with a premium SaaS landing page, authentication pages, dashboard, subjects, study plan, analytics, and settings.

**Architecture:** Use static HTML files with shared CSS and vanilla JavaScript. Each page declares `data-page` on the body, and `js/main.js` initializes page-specific interactions, Chart.js charts, counters, modals, accordions, filtering, sorting, and theme/sidebar state.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, Chart.js CDN, Google Fonts, inline SVG icons.

---

## File Structure

- Create `index.html`: public landing page with hero, dashboard mockup, features, timeline, benefits, stats, testimonials, FAQ, CTA, and footer.
- Create `login.html`: split-screen login page with validation UI and social login placeholders.
- Create `register.html`: split-screen registration page with validation UI.
- Create `dashboard.html`: authenticated app dashboard with sidebar, top nav, stats, planner, subjects, progress rings, charts, AI recommendations, and add-subject modal.
- Create `subjects.html`: subject management table with search, filter, sort, and action controls.
- Create `study-plan.html`: generated timetable with day/week/month controls, task lists, calendar blocks, and exam timeline.
- Create `analytics.html`: detailed analytics dashboard with Chart.js panels and insight cards.
- Create `settings.html`: profile, notifications, theme, study preferences, and account cards.
- Create `css/styles.css`: all tokens, layout primitives, components, responsive behavior, animations, and dark theme.
- Create `js/main.js`: page initialization and reusable UI helpers.
- Create `assets/brand-mark.svg`: local SVG brand mark.
- Create `assets/study-illustration.svg`: local SVG illustration for landing/auth visuals.

## Task 1: Project Skeleton And Shared Assets

**Files:**
- Create: `assets/brand-mark.svg`
- Create: `assets/study-illustration.svg`
- Create: `css/styles.css`
- Create: `js/main.js`

- [ ] **Step 1: Create project asset and source folders**

Run: `mkdir -p css js assets`

Expected: folders exist under `smart-study-planner`.

- [ ] **Step 2: Add SVG brand assets**

Create `assets/brand-mark.svg` with an indigo/blue academic mark and `assets/study-illustration.svg` with a student planning illustration. Keep SVGs self-contained and accessible through `role="img"` where embedded.

- [ ] **Step 3: Add base CSS system**

Create `css/styles.css` with CSS variables, reset, typography, buttons, cards, glass surfaces, app shell, landing modules, auth layout, dashboard widgets, data tables, calendar blocks, modal, chart panels, animation utilities, responsive breakpoints, focus states, and `prefers-reduced-motion`.

- [ ] **Step 4: Add base JavaScript module**

Create `js/main.js` with helpers:

```js
const page = document.body.dataset.page;
initTheme();
initSidebar();
initReveals();
initRipples();
initCounters();
initAccordions();
initAuthValidation();
initModals();
initSubjectTable();
initPlannerTabs();
initCharts(page);
```

- [ ] **Step 5: Verify static assets load**

Run: `find . -maxdepth 2 -type f | sort`

Expected: CSS, JS, and SVG files appear.

## Task 2: Landing Page

**Files:**
- Create: `index.html`
- Modify: `css/styles.css`
- Modify: `js/main.js`

- [ ] **Step 1: Create semantic landing structure**

Create `index.html` with header, hero, feature section, how-it-works timeline, benefits, stats, testimonials, FAQ, CTA, and footer. Include `body data-page="landing"`.

- [ ] **Step 2: Add dashboard mockup and floating widgets**

Use handcrafted HTML and inline SVG icon elements to show weekly schedule blocks, progress widgets, urgency score, and subject cards in the hero visual.

- [ ] **Step 3: Add landing interactions**

Use existing JS helpers for counters, FAQ accordion, reveal animations, ripple buttons, smooth anchor scrolling, and subtle parallax.

- [ ] **Step 4: Validate page structure**

Run: `rg -n "<main|<section|faq|data-count|data-reveal" index.html`

Expected: semantic main/sections, FAQ controls, counters, and reveal hooks exist.

## Task 3: Authentication Pages

**Files:**
- Create: `login.html`
- Create: `register.html`
- Modify: `css/styles.css`
- Modify: `js/main.js`

- [ ] **Step 1: Create login page**

Create `login.html` with split-screen layout, brand panel, email/password fields, remember toggle, social placeholders, and accessible form labels. Include `body data-page="login"`.

- [ ] **Step 2: Create registration page**

Create `register.html` with name, email, password, confirm password, social placeholders, and validation messaging. Include `body data-page="register"`.

- [ ] **Step 3: Implement client-side validation UI**

In `main.js`, validate required fields, email shape, password length, and matching password confirmation. Prevent submission and show inline status text.

- [ ] **Step 4: Validate auth markup**

Run: `rg -n "data-auth-form|aria-describedby|social-btn|auth-shell" login.html register.html`

Expected: both pages contain form hooks, labels/status references, social controls, and auth shell.

## Task 4: Shared App Shell

**Files:**
- Create: `dashboard.html`
- Create: `subjects.html`
- Create: `study-plan.html`
- Create: `analytics.html`
- Create: `settings.html`
- Modify: `css/styles.css`
- Modify: `js/main.js`

- [ ] **Step 1: Add shared sidebar/topbar markup to each app page**

Each authenticated page uses the same `.app-shell`, `.sidebar`, `.topbar`, mobile menu button, search field, notification button, user chip, and theme toggle.

- [ ] **Step 2: Implement sidebar and theme behavior**

In `main.js`, toggle collapsed sidebar state, mobile nav state, and dark theme. Persist theme in `localStorage`.

- [ ] **Step 3: Validate shared shell**

Run: `rg -n "app-shell|sidebar-toggle|theme-toggle|mobile-menu" dashboard.html subjects.html study-plan.html analytics.html settings.html`

Expected: all app pages include shared shell hooks.

## Task 5: Dashboard Page

**Files:**
- Modify: `dashboard.html`
- Modify: `css/styles.css`
- Modify: `js/main.js`

- [ ] **Step 1: Build dashboard content modules**

Add welcome panel, stat cards, smart planner widget, subject cards, progress rings, analytics charts, AI recommendation card, and add-subject modal.

- [ ] **Step 2: Wire modal and progress animations**

Use `data-modal-open`, `data-modal-close`, animated progress bars, CSS conic-gradient rings, and form validation inside the modal.

- [ ] **Step 3: Add dashboard charts**

Load Chart.js from CDN and initialize study hours, readiness, progress, and trend charts when `page === "dashboard"`.

- [ ] **Step 4: Validate dashboard hooks**

Run: `rg -n "studyHoursChart|readinessChart|progress-ring|data-modal|ai-card|schedule-grid" dashboard.html js/main.js`

Expected: chart canvases, progress rings, modal hooks, AI card, and schedule grid exist.

## Task 6: Subjects Page

**Files:**
- Modify: `subjects.html`
- Modify: `css/styles.css`
- Modify: `js/main.js`

- [ ] **Step 1: Build subject management layout**

Add summary cards, search input, difficulty filter, sort select, responsive table, difficulty badges, progress bars, urgency scores, and action buttons.

- [ ] **Step 2: Wire table interactions**

In `main.js`, filter rows by search text and difficulty, sort by subject/progress/exam date, and update visible result count.

- [ ] **Step 3: Validate table hooks**

Run: `rg -n "subject-search|subject-filter|subject-sort|subject-row|data-difficulty|data-progress" subjects.html js/main.js`

Expected: controls and sortable row data exist.

## Task 7: Study Plan Page

**Files:**
- Modify: `study-plan.html`
- Modify: `css/styles.css`
- Modify: `js/main.js`

- [ ] **Step 1: Build timetable views**

Add daily, weekly, and monthly plan panels with calendar-like study blocks, exam countdowns, available-hour summaries, and task checklists.

- [ ] **Step 2: Wire plan tabs**

In `main.js`, use `data-plan-tab` and `data-plan-panel` to switch views with keyboard-safe buttons.

- [ ] **Step 3: Validate planner hooks**

Run: `rg -n "data-plan-tab|data-plan-panel|calendar-block|exam-timeline|task-check" study-plan.html js/main.js`

Expected: tab buttons, panels, calendar blocks, timeline, and tasks exist.

## Task 8: Analytics Page

**Files:**
- Modify: `analytics.html`
- Modify: `css/styles.css`
- Modify: `js/main.js`

- [ ] **Step 1: Build analytics experience**

Add KPI cards, four Chart.js panels, insight cards, productivity report, progress distribution, and urgency ranking.

- [ ] **Step 2: Add analytics charts**

In `main.js`, initialize page-specific charts when `page === "analytics"`.

- [ ] **Step 3: Validate analytics hooks**

Run: `rg -n "analyticsHoursChart|subjectProgressChart|examReadinessChart|productivityTrendChart|insight-card" analytics.html js/main.js`

Expected: analytics canvases and insight cards exist.

## Task 9: Settings Page

**Files:**
- Modify: `settings.html`
- Modify: `css/styles.css`
- Modify: `js/main.js`

- [ ] **Step 1: Build settings layout**

Add profile form, notification toggles, theme preferences, daily study hour controls, reminder settings, and account management card.

- [ ] **Step 2: Wire settings feedback**

Use shared form validation/status behavior and theme toggle state.

- [ ] **Step 3: Validate settings hooks**

Run: `rg -n "settings-grid|notification-toggle|study-hours-input|account-card|profile-form" settings.html js/main.js`

Expected: settings modules and controls exist.

## Task 10: Final Verification

**Files:**
- Verify all created frontend files.

- [ ] **Step 1: Static file scan**

Run: `find . -maxdepth 2 -type f | sort`

Expected: all requested HTML, CSS, JS, and asset files exist.

- [ ] **Step 2: Link integrity scan**

Run: `rg -n "href=\"(dashboard|subjects|study-plan|analytics|settings|login|register|index)\\.html|src=\"(css/styles.css|js/main.js|assets/)" *.html`

Expected: internal links and shared assets are referenced.

- [ ] **Step 3: Start local server**

Run: `python3 -m http.server 8080`

Expected: site available at `http://localhost:8080`.

- [ ] **Step 4: Browser smoke test**

Open landing and app pages. Verify no horizontal overflow, broken charts, missing modals, non-working FAQ, non-working filters, or inaccessible mobile navigation at desktop and mobile widths.

