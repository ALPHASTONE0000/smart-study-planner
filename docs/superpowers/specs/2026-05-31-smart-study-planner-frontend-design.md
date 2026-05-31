# Smart Study Planner Frontend Design

Date: 2026-05-31
Project folder: `smart-study-planner`

## Goal

Build a production-quality static frontend for Smart Study Planner, an academic productivity SaaS that creates personalized study schedules from exam dates, subject difficulty, available study hours, and study progress.

The product should feel intelligent, calm, trustworthy, and globally usable by students. The visual direction is a premium SaaS app shell with a polished marketing site, combining the clarity of Notion, the precision of Linear, the calendar utility of Google Calendar, the encouraging progress cues of Duolingo, and the restraint of Apple-style product UI.

## Scope

Create these files:

- `index.html`
- `login.html`
- `register.html`
- `dashboard.html`
- `subjects.html`
- `study-plan.html`
- `analytics.html`
- `settings.html`
- `css/styles.css`
- `js/main.js`
- `assets/` for local SVG or generated visual assets

Use only HTML5, CSS3, and vanilla JavaScript. Use Chart.js from a CDN for charts because the user explicitly requested Chart.js integrations. No React, Bootstrap, or Tailwind.

## Design System

Use a light academic SaaS theme:

- Primary: deep indigo and royal blue
- Secondary: cyan and emerald
- Accent: amber
- Background: soft white and very light blue
- Text: deep navy/indigo for high contrast

Recommended base palette:

- `#1E1B4B` for primary text and deep indigo surfaces
- `#4338CA` for primary actions
- `#2563EB` for royal blue highlights
- `#06B6D4` for cyan data and schedule accents
- `#10B981` for progress and success states
- `#F59E0B` for urgency and exam warnings
- `#F8FAFC` and `#EEF6FF` for page backgrounds

Typography:

- Use `Plus Jakarta Sans` through Google Fonts.
- Use large, confident landing headings and compact dashboard headings.
- Avoid negative letter spacing and viewport-scaled font sizes.

Visual language:

- Use glassmorphism only for hero/dashboard overlays where it improves depth.
- Use soft shadows, subtle gradients, one consistent 8px to 20px radius scale, and tactile hover states.
- Use inline SVG icons rather than emoji icons.
- Avoid neon colors, excessive dark theme, decorative blob backgrounds, and generic gradient-only hero art.

## Architecture

The frontend will be static and component-like through shared HTML/CSS/JS conventions:

- `styles.css` contains design tokens, layout primitives, landing sections, auth layouts, app shell, page modules, responsive rules, and animation utilities.
- `main.js` initializes page-specific behavior based on `document.body.dataset.page`.
- Reusable JS helpers handle counters, progress animations, accordions, ripple effects, sidebar collapse, dark-mode preference, modals, search/filter/sort interactions, and Chart.js setup.
- Each HTML page includes shared navigation patterns, semantic landmarks, accessibility labels, and the same visual system.

Data will be mock client-side data because the requested deliverable is frontend-only. Mock data should visually represent:

- Users
- Subjects
- Schedule generation
- Progress tracking
- Analytics dashboard
- Exam dates
- Difficulty levels
- Available study hours
- Urgency score
- Personalized schedule generation

## Landing Page

The landing page is the public SaaS entry point.

Sections:

- Hero with headline, subheading, primary and secondary CTAs, animated dashboard mockup, floating study cards, progress widgets, and academic SVG illustration elements.
- Feature cards for automated study planning, smart prioritization, progress tracking, analytics dashboard, dynamic schedule updates, and exam preparation optimization.
- How It Works timeline: Add Subjects, Generate Smart Schedule, Track Progress & Improve.
- Benefits section using a modern infographic layout for time management, productivity, personalized learning, and reduced stress.
- Statistics section with animated counters for study hours managed, subjects organized, tasks completed, and success rate.
- Testimonials from students in different academic contexts.
- FAQ with accessible accordion behavior.
- Final CTA and professional footer.

## Auth Pages

Login and register pages use a premium split-screen layout:

- Left side: brand panel with academic illustration, scheduling preview, or progress summary.
- Right side: glass/card form panel with clear labels and validation states.
- Login fields: email, password, remember me, social login placeholders.
- Register fields: name, email, password, confirm password.
- Validation is client-side visual feedback only, without backend submission.

## App Shell

All authenticated pages share:

- Collapsible sidebar with Dashboard, Subjects, Study Plans, Progress, Analytics, Settings.
- Top navigation with search, notifications, user profile, and theme toggle.
- Responsive mobile top bar with slide-in navigation.
- Light theme by default with a restrained dark preference mode.

Sidebar collapse persists during the session. Theme preference persists in `localStorage`.

## Dashboard Page

The dashboard is the core product experience.

Modules:

- Welcome area with greeting, study summary, next exam, and recommended focus.
- Statistic cards for total subjects, upcoming exams, completed topics, and study hours.
- Smart planner widget with weekly schedule, daily tasks, subject tags, urgency indicators, and calendar-like blocks.
- Subject management cards showing subject name, difficulty, exam date, progress, and urgency score.
- Add Subject button opening a polished modal with validation states.
- Progress rings for completion percentage, hours studied, and remaining topics.
- Chart.js charts for study hours per week, subject progress, exam readiness, and productivity trends.
- AI recommendation widget with contextual suggestions such as Mathematics focus, approaching Physics exam, and study-hour adjustments.

## Subjects Page

The subject management page includes:

- Search, filter, and sort controls.
- Responsive data table with subject, difficulty, exam date, progress, urgency, study hours, and actions.
- Add/edit/delete interactions as front-end mock behavior.
- Difficulty and urgency badges.
- Empty/filter states that remain polished.

## Study Plan Page

The study plan page includes:

- Generated timetable with daily, weekly, and monthly views.
- Calendar-like study blocks grouped by subject and priority.
- Task checklist states.
- Available study hour summary.
- Exam timeline and schedule adjustment indicators.

## Analytics Page

The analytics page includes:

- Large Chart.js panels for study hours per week, subject progress, exam readiness, and productivity trends.
- Insight cards for strongest subject, weakest subject, consistency score, and schedule adherence.
- Visual report section with progress distribution and urgency ranking.
- Animated chart entrance and responsive chart sizing.

## Settings Page

The settings page includes:

- Profile settings with editable form controls.
- Notification settings with toggles.
- Theme preferences.
- Study preference controls such as daily available hours and reminder time.
- Account management card.

## Animation And Interaction

Animations should be premium and restrained:

- Page-load hero reveal.
- Fade-up section reveals with IntersectionObserver.
- Staggered cards.
- Hover lift and depth transitions.
- Button ripple effects.
- Counter animations.
- Progress bar and ring animations.
- Chart.js animation.
- Subtle parallax on hero visual elements.
- Timeline reveal animations.

Respect `prefers-reduced-motion` by disabling non-essential animation.

## Accessibility

Requirements:

- Use semantic HTML landmarks.
- Use labels for form inputs.
- Add ARIA labels for icon-only buttons and accordion controls.
- Ensure keyboard focus states are visible.
- Keep text contrast at or above WCAG AA where possible.
- Avoid conveying status by color alone.
- Ensure modals trap basic focus and close with Escape.

## Responsiveness

Support desktop, laptop, tablet, and mobile:

- Use CSS Grid and Flexbox.
- Avoid horizontal overflow at 375px.
- Collapse dashboard grids to one column on mobile.
- Convert sidebar into mobile drawer.
- Keep charts, tables, and calendar blocks readable with horizontal scrolling only where data-table behavior requires it.

## Validation

After implementation:

- Open `index.html` directly in a browser or serve the folder locally.
- Verify landing, auth pages, dashboard, subjects, study plan, analytics, and settings.
- Check responsive layouts at 375px, 768px, 1024px, and 1440px.
- Confirm FAQ, modals, sidebar collapse, theme toggle, charts, counters, filters, sorting, and animations work.

