# FindIt: Design System and Workflow Guide

FindIt is a campus Lost & Found platform built with React, Vite and Tailwind CSS. It has a public browsing side, a student side and an admin side.

This file is the single reference for the whole group. If a design question comes up, the answer should be here.

---

## 1. Design Concept: The Luggage Tag / Campus Noticeboard

A navy and teal palette, Inter everywhere, a centered gradient hero with three identical feature cards and blurry soft shadows is the default look of generated UIs. FindIt avoids it by borrowing from physical lost and found: tags, labels, stamps, pinned notices and ID numbers.

**Design rules**

- Warm paper background instead of cool grey.
- Hard 1.5px ink borders with a small offset shadow, not blurry soft shadows.
- Item cards styled like a hanging tag, with a mono ID in the corner (e.g. `LF-2026-0142`).
- Real photos, or a plain placeholder with a category icon. No stock illustrations.
- One icon set only (Lucide or Phosphor). No emojis in the UI.
- Short, human copy. "Lost your ID card? Someone might have handed it in." beats "Seamlessly reunite with your belongings."

---

## 2. Color Palette

| Role | Name | Hex | Use |
|---|---|---|---|
| Background | Paper | `#FAF6EE` | Page background |
| Text / borders | Ink | `#1B1B1F` | Main text, headings, borders |
| Primary | Tag Orange | `#E4572E` | Primary buttons, "Report" actions, Lost status |
| Secondary | Forest | `#1F4D3A` | Found status, success, secondary buttons |
| Highlight | Highlighter | `#F2C94C` | "New" markers, Pending status, small highlights |
| Surface | Card | `#FFFFFF` | Cards and forms |
| Muted text | Muted | `#6B675F` | Secondary text, metadata |
| Divider | Line | `#1B1B1F` at 12% opacity | Dividers, light borders |
| Error | Danger | `#B3261E` | Rejected, validation errors |

### Status colors

| Status | Color | Label |
|---|---|---|
| Lost | Tag Orange | LOST |
| Found | Forest | FOUND |
| Pending | Highlighter | PENDING REVIEW |
| Published | Ink outline | PUBLISHED |
| Claim Requested | Highlighter | CLAIM REQUESTED |
| Under Verification | Ink outline | UNDER VERIFICATION |
| Approved | Forest | APPROVED |
| Returned | Ink with check mark | RETURNED |
| Rejected | Danger | REJECTED |
| Archived | Muted | ARCHIVED |

Never rely on color alone. Every status badge must also carry a text label.

---

## 3. Typography

| Use | Font | Notes |
|---|---|---|
| Headings | Bricolage Grotesque (or Fraunces) | Has character, not the default AI font |
| Body and UI | DM Sans (or Instrument Sans) | Clean and readable |
| IDs, dates, codes | IBM Plex Mono | Gives the tag and label feel |

| Element | Size | Weight |
|---|---|---|
| H1 | 48–56px | Bold |
| H2 | 32–36px | Semibold |
| H3 | 20–24px | Semibold |
| Body | 16px | Regular |
| Labels / metadata | 13–14px | Medium |
| Mono IDs | 13px | Medium |

---

## 4. Layout and Spacing

- Container max-width: 1200px
- Desktop side padding: 40–60px
- Spacing scale (only these): 4, 8, 16, 24, 40, 64px
- Card radius: 12px
- Button radius: 8px
- Input height: 44–48px
- Card padding: 20–24px
- Section spacing: 64–80px
- Grid gap: 20–24px
- Navbar height: 72px
- Breakpoints: mobile under 640px, tablet 640–1024px, desktop above 1024px

---

## 5. Tailwind Config Starter

<!-- ```js
// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF6EE',
        ink: '#1B1B1F',
        tag: '#E4572E',
        forest: '#1F4D3A',
        highlight: '#F2C94C',
        muted: '#6B675F',
        danger: '#B3261E',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: { tag: '4px 4px 0 #1B1B1F' },
      borderRadius: { card: '12px' },
    },
  },
} -->
```

Add the fonts in `index.html` through Google Fonts, with real fallbacks (`sans-serif`, `monospace`).

---

## 6. Workflow for Keeping the Design Consistent

1. **Define tokens first.** Colors, fonts, spacing, radius and shadow live in `tailwind.config.js`. No random hex codes in components.
2. **Build shared components once.** Everyone imports them. Nobody rewrites them.
3. **Fix the spacing scale.** Only the values in section 4.
4. **One person owns the design system.** Changes go through that person to prevent drift.
5. **Build page by page** in this order: Home, Browse, Item Details, Report Lost/Found, Login/Sign Up, Student Dashboard, Admin Dashboard.
6. **Review checklist before every merge:**
   - Only design tokens used
   - Checked on mobile, tablet and desktop
   - Loading, empty and error states handled
   - Correct status badges used
   - Component and file names follow the naming rules
7. **Git:** one branch per feature (`feature/item-card`), open a pull request, one teammate reviews, then merge. Test before merging.

### Naming rules

| Thing | Convention | Example |
|---|---|---|
| React components | PascalCase | `ItemCard.jsx` |
| Variables / functions | camelCase | `handleClaimSubmit` |
| CSS classes | kebab-case | `item-card-title` |
| Constants | UPPER_SNAKE_CASE | `MAX_IMAGE_SIZE_MB` |

---

## 7. Reusable Components

| Component | Purpose |
|---|---|
| `Button` | Primary, secondary and ghost variants |
| `StatusBadge` | All statuses from section 2 |
| `ItemCard` | Tag-style card with photo, title, category, location, date, mono ID |
| `FormInput` / `FormSelect` / `FormTextarea` | Labeled inputs with error state |
| `ImageUpload` | Upload with preview and size/type validation |
| `Navbar` / `Footer` | Shared layout |
| `SearchBar` | Home and Browse search |
| `FilterPanel` | Category, location, date, type filters |
| `EmptyState` | No results / no reports yet |
| `Modal` | Claim form, confirmations |
| `ProtectedRoute` | Blocks pages that need login or admin role |

---

## 8. Homepage Structure

1. **Navbar:** logo, Browse, How it works, Report Lost, Report Found, Login.
2. **Hero:** left-aligned headline, one search bar ("What did you lose?") and two buttons, "I lost something" and "I found something". No centered gradient hero.
3. **Recently found:** grid of 6–8 real item cards. This is the most useful thing on the page, so place it high.
4. **How it works:** three numbered steps (Report, Match, Claim). Numbered steps, not a row of identical icon cards.
5. **Stats strip:** items returned, active reports, average return time. Only show once real data exists.
6. **Where to collect items:** campus office location and hours.
7. **Footer.**

---

## 9. Pages

| Page | Access | Main components |
|---|---|---|
| Home | Public | Hero, SearchBar, ItemCard grid, How it works |
| Browse Items | Public | SearchBar, FilterPanel, ItemCard grid, pagination |
| Item Details | Public (claim needs login) | Image gallery, details, claim button |
| Report Lost | Login | Report form, ImageUpload |
| Report Found | Login | Report form, ImageUpload |
| Login / Sign Up | Public | Auth forms |
| Student Dashboard | Login | My reports, my claims, statuses |
| Admin Dashboard | Admin only | Review queue, claims queue, matches, archive |

---

## 10. Lost & Found Management Workflow

### Item lifecycle

```
Reported -> Pending Review -> Published -> Claim Requested -> Under Verification -> Approved -> Returned
                 |                                                  |
             Rejected                                         Claim Rejected -> back to Published

Not claimed within X days -> Archived
```

### Student flow

1. Browse public listings and search or filter by category, location and date.
2. Log in to report an item, choosing Lost or Found.
3. Fill the form: title, category, description, location, date, photo, contact preference.
4. Track report status in the dashboard.
5. If they see their item, click **Claim** and answer a verification question (a hidden detail only the owner would know).
6. Get notified of the decision, then collect the item from the office with ID.

### Admin flow

1. Review new reports and approve or reject them (blocks spam and fake posts).
2. Check possible matches between lost and found reports.
3. Review claims by comparing the claimant's answers with the hidden details.
4. Approve the claim and set a pickup time.
5. Mark the item **Returned** when handed over, and log who collected it.
6. Archive old unclaimed items.

### Decisions the group must make

| Decision | Recommendation |
|---|---|
| Who is admin? | Seeded admin accounts with role-based access. No public admin signup. |
| Claim verification | Hidden-detail question plus student ID or CNIC check at pickup |
| Image limits | Max 3 images, 5MB each, JPG / PNG / WebP |
| Sensitive found items | Do not show full details of IDs and cards publicly. Hide identifying details so claims cannot be faked. |
| Auto-archive | After 60–90 days unclaimed |
| Demo data | Replace with real backend data before final testing |

---

## 11. Frontend Folder Structure

```
src/
  assets/        images, fonts, icons
  components/    shared UI (Button, ItemCard, StatusBadge...)
  pages/         Home, Browse, ItemDetails, ReportLost, ReportFound, Login, dashboards
  layouts/       MainLayout, DashboardLayout
  services/      API calls (items, auth, claims)
  hooks/         useAuth, useItems...
  utils/         helpers, constants, validators
```

---

## 12. Development Order

1. **Foundation:** Tailwind config, fonts, global CSS, design tokens.
2. **Shared components:** Button, StatusBadge, ItemCard, form inputs, Navbar, Footer.
3. **Public pages:** Home and Browse.
4. **Item details and filtering.**
5. **Reporting:** Report Lost and Report Found forms with image upload.
6. **Authentication:** login, sign up, protected routes.
7. **Dashboards:** student and admin.
8. **Backend integration:** replace demo data, connect claims and notifications.
9. **Testing:** functional, responsive, role-based access and edge cases (empty states, invalid uploads, duplicate claims).

---

## 13. Quick Reference Sheet

- **Style:** luggage tag / campus noticeboard, warm and human, not generic SaaS
- **Colors:** Paper `#FAF6EE`, Ink `#1B1B1F`, Tag Orange `#E4572E`, Forest `#1F4D3A`, Highlighter `#F2C94C`
- **Fonts:** Bricolage Grotesque (headings), DM Sans (body), IBM Plex Mono (IDs)
- **Shadow:** `4px 4px 0 #1B1B1F`, borders 1.5px ink
- **Radius:** cards 12px, buttons 8px
- **Container:** 1200px, navbar 72px, inputs 44–48px
- **Icons:** one set only (Lucide or Phosphor)
- **Rule:** tokens only, shared components only, review before merge