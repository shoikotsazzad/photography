# Website Design Recreation

## Workflow

When the user provides a reference image (screenshot) and optionally some CSS classes or style notes:

1. **Generate** a React.js app using Tailwind CSS. Structure components cleanly — no backend needed, all data and content inline.
2. **Screenshot** the rendered page using Puppeteer or equivalent. If the page has distinct sections, capture those individually too.
3. **Compare** your screenshot against the reference image. Check for mismatches in:
   - Spacing and padding (measure in px)
   - Font sizes, weights, and line heights
   - Colors (exact hex values)
   - Alignment and positioning
   - Border radii, shadows, and effects
   - Responsive behavior
   - Image/icon sizing and placement
4. **Fix** every mismatch found. Edit the React components and Tailwind classes.
5. **Re-screenshot** and compare again.
6. **Repeat** steps 3–5 until the result is within ~2–3px of the reference everywhere.

Do NOT stop after one pass. Always do at least 2 comparison rounds. Only stop when the user says so or when no visible differences remain.

## Technical Defaults

- **Frontend:** React.js with Tailwind CSS
- **Backend:** None — no server, no API, no database
- **Images:** Source real photos from the internet (Unsplash, Pexels, or other public CDNs). Use descriptive, relevant image URLs — do not use placeholder services
- Mobile-first responsive design
- Keep components in logical files but avoid over-abstracting

## Rules

- Do not add features, sections, or content not present in the reference image
- Match the reference exactly — do not "improve" the design
- If the user provides CSS classes or style tokens, use them verbatim
- Inline Tailwind classes are fine — no need for a separate CSS file unless necessary
- When comparing screenshots, be specific about what's wrong (e.g., "heading is 32px but reference shows ~24px", "gap between cards is 16px but should be 24px")
- Never use placeholder image services — always use real, publicly accessible image URLs
