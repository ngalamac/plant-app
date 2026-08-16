# LeafWise — Plant Identifier & Community (Expo/React Native)

A full UI/UX implementation of the plant identifier + community app design,
built with **Expo Router**, **TypeScript**, and **React Native**. Every
screen uses mock data and is wired for navigation — you plug in your backend
(API calls, auth, camera/ML inference, etc.) where noted with `// TODO(backend)`
comments.

## Getting started

```bash
npm install
npx expo start
```

Then press `i` for iOS simulator, `a` for Android emulator, or scan the QR
code with Expo Go on your phone.

> Requires Node 18+. If you hit dependency version mismatches, run
> `npx expo install --fix` to align packages with your installed Expo SDK.

## Project structure

```
app/                        Expo Router file-based routes
  _layout.tsx                Root stack (wraps tabs + modals)
  (tabs)/                    Bottom tab navigator
    _layout.tsx                Tab bar config + floating scan button
    index.tsx                  Home
    diagnose.tsx                Diagnose home
    garden.tsx                  My Garden (Garden / Snap History)
    more.tsx                    More / profile hub
    scan-placeholder.tsx        Reserves the center tab slot for ScanFAB
  plant/[id].tsx              Plant detail (Basic info / Care / Culture tabs)
  garden/[collection].tsx     Collection detail (plant list)
  diagnose/
    history.tsx                 Diagnose history list
    [diseaseId].tsx              Disease detail (Overview/Symptom/Causes)
    revive-plan.tsx              Treatment plan checklist
    select-treatments.tsx        Choose which treatments to include
  reminders/index.tsx         Care reminders (grouped, checkable)
  notifications/index.tsx     Notifications feed
  settings/index.tsx          Settings
  books/index.tsx             Plant care library
  trending/index.tsx          Community "Trending" grid feed
  plant-finder/index.tsx      Plant Finder wizard (4 steps)
  modals/
    scan.tsx                    Camera capture (Identify / Diagnose)
    choose-plants.tsx           Multi-select plant picker
    create-collection.tsx       New garden collection form
    move-to-collection.tsx      Save-to-garden collection picker
    add-reminder.tsx            Water/Fertilize frequency popup
    sort-by.tsx                 Sort bottom sheet

src/
  theme/            Design tokens (colors, typography, spacing, shadows)
  components/        Reusable UI: Button, Card, SearchBar, PlantCard, Tag, etc.
  data/mock.ts        Mock plants/collections/reminders/diseases/posts
  types/index.ts      Shared TypeScript interfaces
```

## Design system

Colors, gradients, and spacing in `src/theme/` were sampled from the
reference Figma export (mint/teal gradient header, forest-green text on
off-white/mint surfaces, warm orange "Hot"/"Superhot" tags, pill-shaped
buttons and search bars). Adjust `src/theme/colors.ts` to retheme the whole
app in one place.

## Where to wire up your backend

Search the codebase for `TODO(backend)` — currently in `app/modals/scan.tsx`
around the photo capture / identify / diagnose call. Beyond that:

- **`src/data/mock.ts`** — replace with real API calls / React Query / SWR.
  All screens read from the typed helpers here (`getPlantById`,
  `getCollectionById`, etc.) so swapping the data source is a matter of
  replacing this file's exports with real fetchers.
- **Auth** — no auth flow is included; add a sign-in stack under
  `app/(auth)/` and gate `app/_layout.tsx` on auth state.
- **Camera / ML identify & diagnose** — `app/modals/scan.tsx` already
  requests camera permission and renders a live `CameraView` from
  `expo-camera`. Replace the simulated `setTimeout` in `handleCapture` with
  your actual photo upload + identification/diagnosis API call.
- **Push notifications** — `app/notifications/index.tsx` is static; wire to
  `expo-notifications` + your backend for real alerts.
- **Images** — all photos are placeholder URLs from `picsum.photos` (seeded
  by plant name so they're stable across reloads). Swap for your real plant
  photo CDN.

## Notes on fidelity

This reproduces the reference design's layout, color language, navigation
structure, and interaction patterns (tabs, gradient headers, pill search,
plant cards, health status, revive plans, reminders, community grid, plant
finder wizard, etc.) across all major flows. Some of the ~68 individual
Figma screens were consolidated where they represented minor state variants
of the same screen (e.g. empty/filled states, selected/unselected treatment
items) rather than being built as separate routes — those variants are
handled with component state instead.
