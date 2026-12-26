# LionSpace original website

A dependency-free, responsive multi-page company website built with plain HTML, CSS and JavaScript.

## Run locally

From this folder, start a static server with python -m http.server 8000.
Then open http://localhost:8000/.

## Files

- index.html — semantic page content, metadata, navigation and local image references
- styles.css — existing design tokens plus responsive section, slider and flow layouts
- app.js — mobile navigation, experience tabs and contact-form validation
- page-interactions.js — hero slider, project-card sliders, active section links, flow reveal and count-up facts
- service-modal.js — reusable Examination Services and IT service-detail popups
- favicon.svg — rocket mark
- media/ — local site imagery and wordmark
- media/it/ — optimized IT team, support and infrastructure photos
- media/exam/ — optimized examination hall, centre coordination, paper logistics and answer-script photos
- media/hero/ — original illustrations used for other hero and service visuals

## Pages and routes

- `/` — Home, hero slider, service overview, industries, work grid, collaboration, at-a-glance and contact form.
- `/services/technology/` — Technology services.
- `/services/assessment/` — Assessment and AI grading workflows.
- `/our-story/` — Company story and timeline.

## Customize

The palette, type and layout tokens remain near the top of styles.css. Replace each hero image under media/hero/ while keeping its filename, or update the corresponding image element in index.html. Other content and image alternatives can be edited directly in index.html.

## Existing functionality

The page renders directly without an intro animation. The responsive navbar, assessment and IT modals, hero slider, and email-draft contact form remain wired. The contact form validates client-side and opens an email draft addressed to connect@lionspace.in; it does not send automatically.
