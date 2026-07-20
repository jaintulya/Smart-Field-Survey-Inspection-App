# Smart Field Survey Inspection App

A React Native (Expo) mobile app for field survey inspections. Designed for inspectors to create, manage, and submit surveys with attachments (camera, contacts, location, clipboard) in a clean enterprise-themed interface.

## Tech Stack

- **Framework:** React Native 0.81 + Expo SDK 54
- **Navigation:** Expo Router v3 (file-based routing) with drawer & bottom tabs
- **Language:** JavaScript (JSX)
- **State:** React Context (`SurveyContext`)
- **Key Libraries:**
  - `expo-camera` — Photo/video capture
  - `expo-contacts` — Device contacts integration
  - `expo-location` — GPS coordinates
  - `expo-clipboard` — Clipboard read/write
  - `expo-haptics` — Haptic feedback
  - `@react-native-community/datetimepicker` — Date picker
  - `react-native-safe-area-context` — Safe area insets
  - `expo-linear-gradient` — Gradient visuals
  - `react-native-gesture-handler` — Gesture handling (drawer + tab swipe)
  - `react-native-reanimated` — Smooth animations

## Project Structure

```
mobile/
├── app/
│   ├── _layout.jsx              # Root layout (stack navigator + GestureHandlerRootView)
│   ├── drawer/
│   │   ├── _layout.jsx          # Drawer navigator layout with feature icons
│   │   ├── (tabs)/
│   │   │   ├── _layout.jsx      # Bottom tab navigator with swipe gestures
│   │   │   ├── index.jsx        # Dashboard screen
│   │   │   ├── new-survey.jsx   # New survey creation (multi-step form)
│   │   │   ├── history.jsx      # Survey history with filters
│   │   │   └── profile.jsx      # User profile screen with full editing
│   │   ├── camera.jsx           # Camera capture screen
│   │   ├── contacts.jsx         # Device contacts browser with search
│   │   ├── location.jsx         # GPS location viewer & capture
│   │   ├── clipboard.jsx        # Clipboard manager
│   │   ├── settings.jsx         # App settings
│   │   ├── survey-preview.jsx   # Survey detail/preview
│   │   └── survey-edit.jsx      # Edit existing survey
│   └── index.jsx                # Entry point (redirects to drawer)
├── components/                  # Shared UI components
│   ├── Avatar.jsx               # Profile avatar with gradient ring + initials
│   ├── SearchBar.jsx            # Search input with auto-focus
│   ├── PrimaryButton.jsx        # Reusable primary action button
│   ├── ConfirmationModal.jsx    # Confirm before destructive actions
│   ├── EmptyState.jsx           # Empty list placeholder
│   ├── Card.jsx                 # Base card component
│   ├── Input.jsx                # Styled text input
│   ├── SectionTitle.jsx         # Section header with action
│   ├── SurveyCard.jsx           # Survey list item
│   ├── Badge.jsx                # Status/priority badge
│   ├── LoadingSkeleton.jsx      # Skeleton loading placeholders
│   └── haptic-tab.jsx           # Haptic feedback on tab press
├── constants/
│   └── theme.ts                 # Enterprise color palette & design tokens
├── store/
│   └── SurveyContext.tsx         # Survey state + profile management
└── app.json                     # Expo configuration
```

## Screens

| Screen | Route | Description |
|--------|-------|-------------|
| Dashboard | `(tabs)/index` | Overview, greeting, quick actions, stats |
| New Survey | `(tabs)/new-survey` | Multi-step form (site info → priority/date → attachments → preview/submit) |
| History | `(tabs)/history` | Past surveys with draft/submitted filters and search |
| Profile | `(tabs)/profile` | User avatar, name, role, branch, year, student ID, email — full editing via modal |
| Camera | `drawer/camera` | Photo/video capture with permission handling |
| Contacts | `drawer/contacts` | Device contacts search & selection for survey linking |
| Location | `drawer/location` | GPS coordinates display & capture |
| Clipboard | `drawer/clipboard` | Paste & manage clipboard data |
| Settings | `drawer/settings` | App version & configuration |
| Survey Preview | `drawer/survey-preview` | Full survey detail view with submit/edit/draft actions |
| Survey Edit | `drawer/survey-edit` | Edit an existing survey |

## Features

### Navigation & UX
- **Swipeable bottom tabs** — Swipe left/right on content area to switch tabs: Dashboard → New Survey → History → Profile (and reverse)
- **Drawer navigation** — Slide-out menu with feature-specific module icons (opens via tap on each screen's colored icon)
- **Floating tab bar** — Pill-shaped, absolute-positioned tab bar with gloss highlight
- **No hamburger menu** — Each screen's module icon (48×48) acts as drawer toggle

### Survey Workflow
- **Multi-step survey form** — Step 1: site/client/description + date; Step 2: priority (High/Medium/Low) + attachments
- **Attachments** — Link photos (camera/gallery), contacts, GPS locations, clipboard data
- **Native date picker** — Android/iOS native date selection
- **Priority system** — High / Medium / Low with color-coded cards and checkmarks
- **Draft/Submit workflow** — Save as draft or submit for inspection
- **Full survey preview** — Review all data before submitting
- **Edit submitted surveys** — Modify and re-submit

### Data & Integration
- **Device contacts** — Searchable contact list with phone copy, avatar gradients, pull-to-refresh
- **GPS location** — Current coordinates with clipboard copy
- **Camera capture** — Photo with timestamp, retake/delete/use actions
- **Clipboard manager** — View and paste clipboard content
- **Search & filter** — Filter history by status (All/Draft/Submitted/High/Medium/Low), search by site/client

### Profile & Personalization
- **Full profile editing** — Name, Role, Branch, Year, Student ID, Email via bottom-sheet modal
- **Avatar customization** — Camera / gallery picker with gradient ring
- **Profile propagation** — Name/role appear in Dashboard greeting, Drawer header, Settings
- **Stats dashboard** — Total / Submitted / Pending survey counts per user

### UI Polish
- **Enterprise color palette** — Dark charcoal primary (#2F3B45), vibrant copper accent (#DC6B3E), bright module colors
- **Subtle gloss highlights** — Top-edge shine on cards, tab bar, priority rows
- **Haptic feedback** — Tab press, button press, gesture confirmation
- **Smooth animations** — Reanimated spring scales on cards, fade transitions
- **Colored glow shadows** — Module-specific shadows instead of flat grey
- **Native-feel inputs** — Rounded, bordered, focused states

## Setup

1. Install dependencies:
   ```sh
   cd mobile
   npm install
   ```

2. Start the development server:
   ```sh
   npx expo start
   ```

3. Run on device/emulator:
   - Scan QR code with Expo Go (Android/iOS)
   - Press `a` for Android emulator
   - Press `i` for iOS simulator

## Permissions

The app requests runtime permissions for:
- **Camera** — photo/video capture
- **Contacts** — browse device contacts
- **Location** — GPS coordinates
- **Clipboard** — read/write clipboard data

## Theme

Enterprise design system defined in `constants/theme.ts`:

### Colors
- **Canvas:** `#F8F7F4` (bright warm off-white)
- **Cards/Surface:** `#FFFFFF` (pure white)
- **Primary:** `#2F3B45` (dark charcoal)
- **Accent:** `#DC6B3E` (vibrant copper-orange)
- **Module Colors:**
  - Survey/Clipboard: `#DC6B3E` (accent)
  - Camera: `#8B6FB8` (violet)
  - Location: `#D99A2E` (amber)
  - Contacts: `#5A99C4` (sky)
- **Semantic:**
  - Success: `#5AAA6E`
  - Warning: `#D99A2E`
  - Danger: `#D95C5C`

### Typography
- Hero/H1/H2/H3 scale with 800/700 weights, negative letter-spacing
- Stat: 42px/900 for metrics
- Body/Caption/Small/Label variants for consistent hierarchy

### Shadows
- Colored glow system (accent/violet/amber/rose) instead of flat grey
- Elevation levels: sm/md/lg/xl

### Gradients
- Multi-stop gradients for module identities, quick actions, danger/success states