<!--
Sync Impact Report - Version 1.0.0
═══════════════════════════════════════════════════════════════════
Version Change: Initial → 1.0.0 (MINOR - new constitution created)

Modified Principles: N/A (initial creation)

Added Sections:
  - Core Principles (5 principles for static web development)
  - Performance Standards
  - Development Workflow
  - Governance

Removed Sections: N/A (initial creation)

Templates Requiring Updates:
  ✅ .specify/templates/plan-template.md - reviewed, compatible
  ✅ .specify/templates/spec-template.md - reviewed, compatible
  ✅ .specify/templates/tasks-template.md - reviewed, compatible

Follow-up TODOs:
  - None - all placeholders filled

Rationale for Version 1.0.0:
  Initial constitution establishing governance for static website project
  with focus on code quality, UX consistency, and performance.
═══════════════════════════════════════════════════════════════════
-->

# Spec-Todo Constitution

## Core Principles

### I. Minimal Dependencies

All features MUST prioritize native web APIs over third-party libraries. Dependencies are permitted only when:

- Native APIs lack necessary functionality
- The dependency is well-maintained (active commits within 6 months)
- The dependency has no transitive dependencies, OR
- Total bundled size including all dependencies remains under 50KB (gzipped)

**Rationale**: Minimal dependencies reduce security surface area, improve long-term maintainability, decrease bundle size, and ensure the project remains functional as the web platform evolves. Heavy dependencies create technical debt and potential abandonment risk.

### II. Modern Web Standards

Code MUST use current web standards (HTML5, CSS3, ES2020+) without polyfills or legacy browser support. Features MUST work in:

- Latest 2 versions of Chrome, Firefox, Safari, Edge
- Mobile Safari (iOS 15+)
- Chrome Mobile (Android 10+)

Graceful degradation is REQUIRED for non-critical features. Core functionality MUST NOT depend on cutting-edge APIs with <90% browser support (per caniuse.com).

**Rationale**: Modern standards provide better performance, security, and developer experience. Supporting only recent browsers eliminates polyfill overhead and allows use of performant native features. The 90% threshold ensures accessibility while avoiding legacy bloat.

### III. Responsive & Mobile-First

All UI MUST be designed mobile-first and tested at these breakpoints:

- Mobile: 320px - 767px (touch-optimized, minimum 44px tap targets)
- Tablet: 768px - 1023px
- Desktop: 1024px+ (progressive enhancement)

Touch and keyboard navigation MUST both be fully functional. Viewport meta tag MUST be configured correctly. No horizontal scrolling on any device.

**Rationale**: Mobile-first design ensures core functionality works on constrained devices. Touch targets sized per Apple/Google guidelines prevent user frustration. Keyboard accessibility is required for users with disabilities and power users.

### IV. Performance Budgets (NON-NEGOTIABLE)

Every page MUST meet these performance budgets on 3G connections:

- First Contentful Paint (FCP): < 1.5 seconds
- Largest Contentful Paint (LCP): < 2.5 seconds
- Time to Interactive (TTI): < 3.5 seconds
- Cumulative Layout Shift (CLS): < 0.1
- Total page weight: < 500KB (uncompressed), < 150KB (gzipped)
- JavaScript bundle: < 150KB (uncompressed), < 50KB (gzipped)

Performance testing MUST be performed using Chrome DevTools throttling (Fast 3G profile) and Lighthouse CI. Any PR that regresses metrics by >10% MUST be rejected or optimized before merge.

**Rationale**: Performance directly impacts user satisfaction, accessibility, and SEO. Users on slow connections or low-end devices must have acceptable experiences. Performance budgets prevent gradual degradation over time.

### V. Code Quality & Consistency

All code MUST follow these quality standards:

- Semantic HTML5 elements (no div-soup)
- CSS follows BEM or consistent naming convention
- JavaScript is linted (ESLint) with zero warnings
- Maximum function complexity: 10 (cyclomatic complexity)
- Meaningful variable/function names (no single-letter except loop counters)
- Comments required for non-obvious logic
- Consistent formatting via Prettier (or equivalent)

**Rationale**: Consistent code quality enables team collaboration, reduces bugs, improves maintainability, and lowers cognitive load for code reviews. Quality gates prevent technical debt accumulation.

## Performance Standards

### Asset Optimization

- Images MUST be optimized (WebP with JPEG fallback, or optimized PNG/SVG)
- CSS MUST be minified in production
- JavaScript MUST be minified and tree-shaken in production
- Critical CSS MUST be inlined for above-the-fold content
- Fonts MUST use `font-display: swap` and be subset when possible
- No unused CSS/JS in production bundles (verified via coverage tools)

### Caching Strategy

- Static assets MUST have cache headers (min 1 year for immutable resources)
- HTML MUST have appropriate cache validation headers
- Service Worker caching is RECOMMENDED for offline support
- CDN usage is RECOMMENDED for static assets

### Loading Strategy

- Images below the fold MUST use lazy loading (`loading="lazy"`)
- Third-party scripts MUST use `async` or `defer` attributes
- Resource hints (`preconnect`, `dns-prefetch`) MUST be used for external domains
- Critical path resources MUST be prioritized (no render-blocking resources)

## Development Workflow

### Quality Gates

All features MUST pass these gates before merging:

1. **Code Review**: At least one approved review from a maintainer
2. **Lighthouse Score**: Performance ≥90, Accessibility ≥95, Best Practices ≥95, SEO ≥90
3. **Visual Testing**: Screenshots at all 3 breakpoints (mobile, tablet, desktop)
4. **Manual Testing**: Tested in at least 2 different browsers
5. **Performance Budget**: All metrics within defined budgets
6. **Accessibility**: Keyboard navigation works, ARIA labels present where needed

### Testing Requirements

- Manual testing is PRIMARY method (automated testing optional for static sites)
- Accessibility testing using browser DevTools and keyboard-only navigation REQUIRED
- Cross-browser testing REQUIRED for any JavaScript functionality
- Responsive design testing at all breakpoints REQUIRED

### Documentation

- Feature specs MUST include responsive design requirements
- Breaking changes MUST be documented in CHANGELOG.md
- README.md MUST be updated for new user-facing features
- Code comments MUST explain "why" not "what"

## Governance

### Amendment Process

1. Propose amendment via pull request to `constitution.md`
2. Document rationale and impact assessment
3. Increment version per semantic versioning rules
4. Update all dependent templates and documentation
5. Require approval from project maintainer(s)

### Version Semantics

- **MAJOR**: Backward incompatible changes (e.g., removing a principle, browser support changes)
- **MINOR**: New principles or expanded requirements (e.g., adding new performance budget)
- **PATCH**: Clarifications, typo fixes, non-semantic refinements

### Compliance

- All feature specifications MUST be validated against this constitution
- Plan templates MUST include "Constitution Check" section
- Violations MUST be justified in "Complexity Tracking" section
- Repeated unjustified violations trigger architecture review

### Authority

This constitution supersedes all other development practices. When conflicts arise between this document and other guidance, this constitution takes precedence. Runtime development guidance is maintained separately in feature-specific documentation but MUST align with these principles.

**Version**: 1.0.0 | **Ratified**: 2025-11-06 | **Last Amended**: 2025-11-06
