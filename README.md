# 🏰 Kingdom of Nikah — Interactive Muslim Wedding Adventure

An interactive, responsive 3D Muslim wedding website game built with **React**, **TypeScript**, **Three.js / React Three Fiber**, and **Tailwind CSS**.

Guests enter an Arabian palace at night, select their guest avatar, explore illuminated courtyards and gardens, uncover the couple's story, discover memory tokens, and respond to the wedding invitation.

---

## ✨ Features

- **Cinematic Royal Entrance**: Night palace skyline featuring a glowing crescent moon, ambient fog, floating golden dust motes, and customizable couple greetings.
- **Modest Character Selection**:
  - **Gentleman Avatar**: Ivory bespoke sherwani with handcrafted gold embroidery, matching sash, and royal turban.
  - **Lady Avatar**: Deep emerald silk abaya paired with a modest hijab and champagne gold filigree trims.
- **Third-Person Player Controller**:
  - Real 3D character movement with walking/idle procedural animations and smooth directional turning.
  - Orbit camera with easing, mouse drag look, and mobile touch drag region.
- **Connected Explorable Palace**:
  1. **Royal Courtyard** (Center): Grand fountain with shimmering water, pointed Islamic arches, minarets with crescent finials, and colonnades.
  2. **Moonlight Garden** (West Wing): Date palms, glowing water pools, and 4 interactive story pedestals revealing the couple's journey.
  3. **Memory Gallery** (East Wing): Royal framed photograph gallery with lightboxes and 3 collectible memory tokens (*Sabr*, *Shukr*, *Mawaddah*).
  4. **Grand Nikah Hall** (North Sanctuary): Grand ceremonial dais, chandeliers, emerald aisle carpet, and interactive ceremony details kiosk.
  5. **Royal Celebration** (South Pavilion): Festive banquet hall with candelabras and the Royal RSVP Desk.
- **Full Mobile & Desktop Support**:
  - **Desktop**: `WASD` / Arrow keys to move, mouse drag to look, `E` to interact, `ESC` for settings.
  - **Mobile**: Touch-responsive Virtual Joystick on the bottom-left, swipe-to-look camera pad on the bottom-right, and contextual "INTERACT" touch button.
- **Integrated Quest & Progress System**:
  - 5 Quests tracking palace exploration, story discovery, gallery tokens, ceremony visit, and RSVP completion.
  - Interactive mini-map with fast-travel / teleport capability to any pavilion.
- **Wedding Details & RSVP**:
  - Traditional invitation view accessible from the HUD or in-game kiosk.
  - Fully validated RSVP form with confetti celebration and clear, honest front-end demo state.
- **Audio & Accessibility**:
  - Ethereal ambient royal palace audio engine synthesized with the Web Audio API (zero external audio files or broken links, browser autoplay compliant).
  - Power Saver / Low-Graphics mode (adjusts shadow maps and DPR for mobile battery efficiency).
  - Reduced Motion mode (disables camera and character swaying for accessibility).

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or pnpm

### Installation

```bash
git clone <repository-url>
cd wedding
npm install
```

### Running Locally

```bash
# Start development server with hot-reload
npm run dev

# Or build and run production preview
npm run build
npm run preview
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📝 Editable Wedding Placeholders

All wedding details, timeline events, and photographs are located in central configuration files.

### 1. Couple & Venue Details: `src/config/wedding.ts`

| Setting | Placeholder Value | What to Replace With |
| :--- | :--- | :--- |
| `couple.groom` | `"Groom"` | Real groom's name |
| `couple.bride` | `"Bride"` | Real bride's name |
| `schedule.weddingDate` | `"DATE TO BE ANNOUNCED"` | E.g. `"Saturday, October 24, 2026"` |
| `schedule.nikahTime` | `"TIME TO BE ANNOUNCED"` | E.g. `"5:30 PM (Maghrib Prayers to Follow)"` |
| `schedule.receptionTime` | `"TIME TO BE ANNOUNCED"` | E.g. `"7:30 PM"` |
| `schedule.rsvpDeadline` | `"RSVP DEADLINE TO BE ANNOUNCED"` | E.g. `"September 30, 2026"` |
| `venue.name` | `"VENUE TO BE ANNOUNCED"` | Name of wedding hall / mosque |
| `venue.address` | `"PALACE ADDRESS TO BE ANNOUNCED"` | Physical address |
| `venue.googleMapsUrl` | `"https://maps.google.com"` | Direct Google Maps pin link |
| `rsvp.whatsappPhoneNumber` | `""` | Optional WhatsApp contact (e.g. `"+1234567890"`) |

### 2. Couple Story & Timeline: `src/config/story.ts`
Edit the 4 story cards (`The Beginning`, `A Beautiful Journey`, `The Proposal & Blessing`, `A New Chapter`) to tell your personal journey.

### 3. Memory Gallery: `src/config/gallery.ts`
Replace the placeholder SVG thumbnails with URLs or imported photos of the couple and families.

---

## 🗄️ Connecting a Live RSVP Backend

Currently, the RSVP operates in **Demonstration Mode** (validated and stored locally in the session) so the website works immediately without requiring database credentials.

To connect a live backend:

### Option A: Supabase
1. Create a table `rsvps` in Supabase with columns: `full_name`, `email_or_phone`, `attendees_count`, `status`, `dietary_or_notes`.
2. Install `@supabase/supabase-js`.
3. In `src/config/wedding.ts`, set `isBackendConnected: true`.
4. In `src/components/RSVPForm/RSVPModal.tsx`, insert rows via `supabase.from('rsvps').insert(...)`.

### Option B: Firebase Firestore
1. Initialize Firebase app with your config keys.
2. In `handleSubmit`, call `addDoc(collection(db, "rsvps"), formData)`.

---

## 🚢 Deployment

The project can be deployed to any static host:

- **Vercel**: Run `npx vercel` or link your Git repository.
- **Netlify**: Set build command to `npm run build` and publish directory to `dist`.
- **GitHub Pages / Cloudflare Pages**: Connect repo and set output folder to `dist`.
