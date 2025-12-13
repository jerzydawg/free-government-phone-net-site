# Deep URL and SEO Structure Audit Report

Generated: 2025-12-13T08:48:58.243Z

## Summary
- **Total Checks Passed:** 30
- **Total Issues Found:** 10

## Detailed Results


### ROUTING

**Passed (8):**
- ✅ src/pages/index.astro: Uses parseStateSubdomain
- ✅ src/pages/index.astro: Checks stateSubdomainInfo
- ✅ src/pages/index.astro: Rewrites state subdomain to /{abbr}/
- ✅ src/pages/[...all].astro: Handles .php extension
- ✅ src/pages/[...all].astro: Uses parseStateSubdomain
- ✅ src/pages/[...all].astro: Parses {city}-{state}.php format
- ✅ src/middleware.ts: Allows new format paths
- ✅ src/middleware.ts: Uses parseStateSubdomain

**Issues (0):**
- None


### URLFUNCTIONS

**Passed (4):**
- ✅ getCitySubdomainURL: Uses stateNameSlug parameter
- ✅ getStateSubdomainURL: Uses stateNameSlug
- ✅ createStateSlug: Function exists
- ✅ slugToStateName: Function exists

**Issues (1):**
- ❌ getCitySubdomainURL: Missing .php extension


### COMPONENTS

**Passed (1):**
- ✅ src/pages/[state]/index.astro: Uses getStateSubdomainURL

**Issues (6):**
- ⚠️ src/components/RelatedCities.astro: Uses getCitySubdomainURL but may not use stateNameSlug
- ⚠️ src/components/SimilarCities.astro: Uses getCitySubdomainURL but may not use stateNameSlug
- ⚠️ src/components/ProgramCities.astro: Uses getCitySubdomainURL but may not use stateNameSlug
- ⚠️ src/components/sections/CitiesSection.astro: Uses getCitySubdomainURL but may not use stateNameSlug
- ⚠️ src/pages/[state]/index.astro: Uses getCitySubdomainURL but may not use stateNameSlug
- ⚠️ src/pages/[state]/[city].astro: Uses getCitySubdomainURL but may not use stateNameSlug


### SITEMAPS

**Passed (2):**
- ✅ src/pages/sitemap-[num].xml.ts: Uses getStateSubdomainURL
- ✅ src/pages/sitemap-[num].xml.ts: Fetches state names for slugs

**Issues (2):**
- ❌ src/pages/sitemap-[num].xml.ts: Missing .php extension in URLs
- ❌ src/pages/sitemap.xml.ts: Missing .php extension in URLs


### HEADINGS

**Passed (7):**
- ✅ City page: Has 1 H1 tag(s)
- ✅ City page: H1 contains keyword variable
- ✅ City page: Has 10 H2 tags (>=8 required)
- ✅ City page: Has 29 H3 tags (>=15 required)
- ✅ City page: H2 sections use keyword variations
- ✅ State page: Has 1 H1 tag(s)
- ✅ State page: Has 3 H2 tags (>=3 required)

**Issues (1):**
- ⚠️ State page: Has only 3 H3 tags (need >=5)


### EDGECASES

**Passed (6):**
- ✅ createStateSlug: Function exists for multi-word states
- ✅ slugToStateName: Function exists for reverse conversion
- ✅ City slug: Handles special characters (normalize)
- ✅ City slug: Handles apostrophes
- ✅ State subdomain routing: Has error handling
- ✅ City URL routing: Has error handling

**Issues (0):**
- None


### CONSISTENCY

**Passed (2):**
- ✅ No old URL formats found in components
- ✅ All components use getCitySubdomainURL for city links

**Issues (0):**
- None

