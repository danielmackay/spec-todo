<!--
Sync Impact Report - Version 2.1.0
═══════════════════════════════════════════════════════════════════
Version Change: 2.0.0 → 2.1.0 (MINOR - added guidance to existing principle)

Modified Principles:
  - UPDATED: Principle I (Modern Web Standards) - added React framework guidance
  - UPDATED: Principle IV (Code Quality & Consistency) - clarified component patterns

Added Sections:
  - React/component guidance in Principle I
  - Component architecture standards in Principle IV

Removed Sections: N/A

Templates Requiring Updates:
  ✅ specs/001-todo-task-manager/research.md - UPDATED (React for DOM manipulation)
  ⏳ specs/001-todo-task-manager/plan.md - verify React approach documented
  ⏳ specs/001-todo-task-manager/quickstart.md - verify React patterns included

Follow-up TODOs:
  - Ensure all feature specs use React for DOM manipulation
  - Update quickstart guides with React component patterns

Rationale for Version 2.1.0:
  MINOR version bump adds explicit guidance that React should be used for
  DOM manipulation and state management in interactive features. This
  clarifies that while native APIs are preferred for static content,
  React's declarative component model is the standard for dynamic UIs.
  Backward compatible with v2.0.0 as it doesn't remove any capabilities.
═══════════════════════════════════════════════════════════════════
-->

# Spec-Todo Constitution

## Core Principles

### I. Modern Web Standards

Code MUST use current web standards (HTML5, CSS3, ES2020+) without polyfills or legacy browser support. Features MUST work in:

- Latest 2 versions of Chrome, Firefox, Safari, Edge
- Mobile Safari (iOS 15+)
- Chrome Mobile (Android 10+)

For **interactive features requiring DOM manipulation**, React (via Next.js) MUST be used instead of vanilla JavaScript. React's declarative component model and Virtual DOM provide:

- Type-safe component interfaces with TypeScript
- Efficient UI updates through reconciliation
- Reusable component architecture
- Standard patterns for state management (hooks)

For **static content** (Server Components), native HTML generation is preferred with zero client-side JavaScript.

Graceful degradation is REQUIRED for non-critical features. Core functionality MUST NOT depend on cutting-edge APIs with <90% browser support (per caniuse.com).

**Rationale**: Modern standards provide better performance, security, and developer experience. React's declarative approach reduces bugs and improves maintainability compared to imperative DOM manipulation. Supporting only recent browsers eliminates polyfill overhead and allows use of performant native features. The 90% threshold ensures accessibility while avoiding legacy bloat.

### II. Responsive & Mobile-First

All UI MUST be designed mobile-first and tested at these breakpoints:

- Mobile: 320px - 767px (touch-optimized, minimum 44px tap targets)
- Tablet: 768px - 1023px
- Desktop: 1024px+ (progressive enhancement)

Touch and keyboard navigation MUST both be fully functional. Viewport meta tag MUST be configured correctly. No horizontal scrolling on any device.

**Rationale**: Mobile-first design ensures core functionality works on constrained devices. Touch targets sized per Apple/Google guidelines prevent user frustration. Keyboard accessibility is required for users with disabilities and power users.

### III. Performance Budgets (NON-NEGOTIABLE)

Every page MUST meet these performance budgets on 3G connections:

- First Contentful Paint (FCP): < 1.5 seconds
- Largest Contentful Paint (LCP): < 2.5 seconds
- Time to Interactive (TTI): < 3.5 seconds
- Cumulative Layout Shift (CLS): < 0.1
- Total page weight: < 500KB (uncompressed), < 150KB (gzipped)
- JavaScript bundle: < 150KB (uncompressed), < 50KB (gzipped)

Performance testing MUST be performed using Chrome DevTools throttling (Fast 3G profile) and Lighthouse CI. Any PR that regresses metrics by >10% MUST be rejected or optimized before merge.

**Rationale**: Performance directly impacts user satisfaction, accessibility, and SEO. Users on slow connections or low-end devices must have acceptable experiences. Performance budgets prevent gradual degradation over time.

### IV. Code Quality & Consistency

All code MUST follow these quality standards:

- Semantic HTML5 elements (no div-soup)
- **React Components**: Use functional components with TypeScript interfaces for props
- **State Management**: Use React hooks (useState, useEffect, useCallback) for client-side state
- **CSS**: Tailwind CSS utility-first approach or consistent naming convention
- JavaScript/TypeScript linted (ESLint) with zero warnings
- Maximum function/component complexity: 10 (cyclomatic complexity)
- Meaningful variable/function names (no single-letter except loop counters, map indices)
- Comments required for non-obvious logic
- Consistent formatting via Prettier (or equivalent)

**Component Architecture Standards**:

- Server Components for static content (no client JS needed)
- Client Components (`'use client'`) for interactive features only
- Props interfaces defined with TypeScript for type safety
- Custom hooks for reusable logic (e.g., `useTasks()`, `useLocalStorage()`)
- Component composition over complex monolithic components

**Rationale**: Consistent code quality enables team collaboration, reduces bugs, improves maintainability, and lowers cognitive load for code reviews. React's component model promotes reusability and testability. Quality gates prevent technical debt accumulation.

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

**Version**: 2.1.0 | **Ratified**: 2025-11-06 | **Last Amended**: 2025-11-06
