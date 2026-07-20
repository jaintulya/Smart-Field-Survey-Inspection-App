# Smart Field Survey Inspection App

A React Native (Expo) mobile app for field survey inspections. Designed for inspectors to create, manage, and submit surveys with attachments (camera, contacts, location, clipboard) in a pastel-light themed interface.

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

## Project Structure

```
mobile/
├── app/
│   ├── _layout.jsx              # Root layout (stack navigator)
│   ├── drawer/
│   │   ├── _layout.jsx          # Drawer navigator layout
│   │   ├── (tabs)/
│   │   │   ├── _layout.jsx      # Bottom tab navigator (Dashboard, New Survey, History, Profile)
│   │   │   ├── index.jsx        # Dashboard screen
│   │   │   ├── new-survey.jsx   # New survey creation (multi-step form)
│   │   │   ├── history.jsx      # Survey history with filters
│   │   │   └── profile.jsx      # User profile screen
│   │   ├── camera.jsx           # Camera capture screen
│   │   ├── contacts.jsx         # Device contacts browser
│   │   ├── location.jsx         # GPS location viewer
│   │   ├── clipboard.jsx        # Clipboard manager
│   │   ├── settings.jsx         # App settings
│   │   ├── survey-preview.jsx   # Survey detail/preview
│   │   └── survey-edit.jsx      # Edit existing survey
│   └── index.jsx                # Entry point (redirects to drawer)
├── components/                  # Shared UI components
│   ├── SearchBar.jsx
│   ├── PrimaryButton.jsx
│   ├── ConfirmationModal.jsx
│   ├── EmptyState.jsx
│   └── haptic-tab.jsx
├── constants/
│   └── theme.ts                 # Colour palette & design tokens
├── store/
│   └── SurveyContext.tsx         # Survey state management
└── app.json                     # Expo configuration
```

## Screens

| Screen | Route | Description |
|--------|-------|-------------|
| Dashboard | `(tabs)/index` | Overview, greeting, quick actions |
| New Survey | `(tabs)/new-survey` | Multi-step form (site info → priority/date → attachments → preview/submit) |
| History | `(tabs)/history` | Past surveys with draft/submitted filters and search |
| Profile | `(tabs)/profile` | User avatar, name, role, picture picker |
| Camera | `drawer/camera` | Photo/video capture with permission handling |
| Contacts | `drawer/contacts` | Device contacts search & selection for survey linking |
| Location | `drawer/location` | GPS coordinates display & capture |
| Clipboard | `drawer/clipboard` | Paste & manage clipboard data |
| Settings | `drawer/settings` | App version & configuration |
| Survey Preview | `drawer/survey-preview` | Full survey detail view with submit/edit/draft actions |
| Survey Edit | `drawer/survey-edit` | Edit an existing survey |

## Features

- **Authentication-free** — open access, profile managed in-app
- **Drawer navigation** — slide-out menu with feature-specific icons
- **Bottom tab bar** — floating, pill-shaped tab bar with 4 tabs
- **Multi-step survey form** — step-by-step creation with validation
- **Attachments** — link photos, contacts, locations, and clipboard data to surveys
- **Date picker** — native date selection for survey scheduling
- **Priority system** — Low / Medium / High / Critical
- **Draft/Submit workflow** — save surveys as draft or submit for inspection
- **Search & filter** — filter history by status (Draft/Submitted), search by site/client
- **Contacts integration** — browse device contacts, copy numbers, link to surveys
- **Pull-to-refresh** — refresh contacts list
- **Confirmation modals** — confirm before destructive actions
- **Pastel light theme** — consistent colour palette across all screens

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

Pastel-light colour scheme defined in `constants/theme.ts`:
- Canvas: `#F0F2F5`, Base: `#FFFFFF`, Surface: `#F8F9FA`
- Primary: `#4A90E2`, Violet: `#8B5CF6`, Sky: `#38BDF8`, Amber: `#F59E0B`
- Text: `#1A202C` (primary), `#64748B` (secondary), `#94A3B8` (muted)
