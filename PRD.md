# PM Ideation Board - Product Requirements Document

## Problem Statement

Product Managers frequently encounter "lightning in a bottle" moments—user complaints, feature ideas, pain points—that need immediate capture but get lost in scattered notes, Slack threads, or forgotten notebooks. Existing tools are either too heavyweight (Jira, ProductBoard) for quick capture or too unstructured (notes apps) for later organization and refinement.

**User pain points:**
- Ideas die in note-taking apps with no structure for development
- Context switching to heavyweight PM tools kills momentum during ideation
- No clear path from "raw idea" to "actionable spec"
- Difficulty revisiting and organizing ideas weeks/months later
- Fear of losing work without proper backup mechanisms

## Target User

Individual Product Managers who need a personal thinking space for idea capture and development. Desktop-focused workflow, values speed and minimalism over collaboration features.

## Core User Journey

1. **Capture**: PM has idea → opens app → creates new card with title in seconds
2. **Develop**: PM clicks card → fills in PRD, vignettes (user complaints), potential solutions over time
3. **Organize**: PM uses search/filters/tags to surface related ideas or review what needs work
4. **Export**: PM copies polished ideas to team tools (Jira, Notion) or backs up entire board

## Requirements

### MVP Features (Phase 1)

**Idea Management**
- Create new idea card with title
- Click card to expand modal with three sections: PRD, Vignettes, Solutions
- Edit all fields with auto-save to local storage
- Delete idea with confirmation
- Visual indicator of completion status (empty, partial, complete)

**Organization**
- Text search across all fields (title, PRD, vignettes, solutions)
- Filter by status: "All," "Incomplete," "Complete"
- Sort by: "Recently edited" (default), "Oldest first," "A-Z"
- Display created/last edited timestamp on cards

**Data Persistence**
- Store all data in browser local storage
- Export entire board as JSON file
- Import board from JSON file (with merge/replace options)

**Keyboard Shortcuts**
- `Cmd/Ctrl + N`: Create new idea
- `Cmd/Ctrl + K`: Focus search
- `Esc`: Close modal
- `Cmd/Ctrl + S`: Manual save trigger (even though auto-save exists)

**Design**
- Black and white only
- Helvetica font family throughout
- Minimalist grid layout for cards
- Clean modal overlay for expanded view
- No unnecessary visual flourish

### Phase 2 Features

**Enhanced Organization**
- Free-form tagging system
- Filter by tags (single and multi-select)
- "Has/Missing" filters (e.g., "Missing solutions")
- Markdown support in text fields

**Export Options**
- Copy individual idea as formatted Markdown
- Copy idea formatted for Jira ticket description

**UX Polish**
- Drag-and-drop card reordering
- Archive vs. permanent delete
- Empty state with helpful onboarding
- Keyboard navigation between cards (arrow keys)

### Nice-to-Have Features

- Intensity/priority rating on cards
- Link related ideas together
- Dark mode toggle (while staying monochrome)
- Changelog per idea

## Success Metrics

**Adoption metrics:**
- Time from opening app to first idea created < 10 seconds
- Number of ideas captured per user per week

**Engagement metrics:**
- Percentage of ideas with all three sections filled
- Return usage rate (users coming back after 7+ days)
- Average time spent developing an idea before export

**Quality metrics:**
- User feedback on "ideas I actually used" vs. "ideas that died"
- Export action frequency (indicates ideas graduating to real tools)

## Technical Considerations

**Storage:**
- Browser localStorage API (5-10MB limit, sufficient for thousands of text-based ideas)
- No backend/database required
- Data lives entirely in user's browser

**Browser Support:**
- Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
- Desktop-optimized, no mobile responsive requirements

**Performance:**
- Instant load time for <100 ideas
- Debounced auto-save (300ms delay)
- Fuzzy search with <100ms response time

## Open Questions

1. **Data loss prevention**: Should we show a warning if user hasn't exported in 30+ days?
2. **Card density**: How many cards visible before pagination/virtualization becomes necessary?
3. **Markdown editor**: Use plain textarea or lightweight markdown editor with preview?
4. **Tag autocomplete**: Should previously used tags auto-suggest, or keep it fully free-form?
5. **Multi-device sync**: If users want this on phone later, would we add cloud sync or keep export/import model?

## Out of Scope

- Real-time collaboration
- Cloud storage or accounts/authentication
- Mobile app or responsive mobile design
- Integrations requiring API keys or OAuth
- AI-powered suggestions or analysis
- Version history beyond simple timestamps
- Commenting or discussion threads
- Notifications or reminders

## Launch Plan

**MVP Release:**
- Ship core idea management + search/filter + export
- Dogfood with 2-3 PMs for 2 weeks
- Iterate on keyboard shortcuts and UX friction points

**Phase 2:**
- Add tagging and enhanced filters based on usage patterns
- Polish export formats based on what tools users actually use
- Add markdown support if plain text feels limiting

## Appendix: Example Idea Card

**Title:** "Onboarding takes 47 clicks to complete"

**PRD Section:**
*Problem*: New users abandon during onboarding due to excessive steps. Analytics show 60% drop-off at payment method screen.
*Goals*: Reduce onboarding to <10 clicks, increase completion rate to 80%
*Success Metrics*: Completion rate, time to first value, support tickets about setup

**Vignettes:**
- "I just wanted to try the product but you're asking for my credit card before I even see the value" - User interview, Jan 2024
- "Why do I need to verify my email twice?" - Support ticket #3847
- "I gave up and went to [Competitor]" - Churn survey response

**Solutions:**
- Progressive profiling: collect info only when needed
- Guest mode: let users explore before account creation
- Social sign-in to reduce friction
- Pre-fill fields with smart defaults