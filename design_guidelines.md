# Scalp Tracker Design Guidelines

## Design Approach: Material Design System
**Rationale**: Health tracking utility apps require clear information hierarchy, robust data visualization, and intuitive mobile interactions. Material Design provides excellent patterns for data-dense mobile interfaces with strong visual feedback and touch-optimized controls.

## Core Design Principles
- **Clarity First**: Health data must be instantly readable and actionable
- **Touch-Optimized**: All interactive elements sized for mobile touch (minimum 44px tap targets)
- **Progressive Disclosure**: Show today's essentials first, deeper insights on demand
- **Visual Feedback**: Clear states for logged vs. unlogged days, metric trends

---

## Color Palette

### Light Mode
- **Background**: 0 0% 98% (near white)
- **Surface/Cards**: 0 0% 100% (pure white)
- **Primary**: 200 85% 45% (calming health blue)
- **Primary Variant**: 200 90% 35% (deeper blue for emphasis)
- **Success/Positive**: 145 65% 42% (healthy green)
- **Warning**: 35 85% 55% (moderate orange for alerts)
- **Error**: 0 72% 51% (attention red)
- **Text Primary**: 220 15% 15% (near black)
- **Text Secondary**: 220 10% 45% (medium gray)

### Dark Mode
- **Background**: 220 15% 8% (deep charcoal)
- **Surface/Cards**: 220 12% 12% (elevated surface)
- **Primary**: 200 75% 55% (lighter health blue)
- **Primary Variant**: 200 80% 65% (bright accent)
- **Success**: 145 55% 52% (vibrant green)
- **Warning**: 35 80% 60% (warm orange)
- **Error**: 0 65% 60% (soft red)
- **Text Primary**: 0 0% 95% (off white)
- **Text Secondary**: 220 10% 65% (light gray)
- **Input Fields**: 220 12% 15% (slightly elevated from surface)

---

## Typography

### Font Family
- **Primary**: Inter (via Google Fonts CDN) - clean, highly legible for data
- **Monospace**: JetBrains Mono - for numeric data display

### Type Scale
- **Page Titles**: text-2xl font-semibold (24px)
- **Section Headers**: text-lg font-medium (18px)
- **Metric Labels**: text-sm font-medium (14px)
- **Body Text**: text-base (16px)
- **Metric Values**: text-3xl font-bold monospace (30px for emphasis)
- **Helper Text**: text-xs text-secondary (12px)

---

## Layout System

### Spacing Primitives
**Consistent spacing using Tailwind units: 2, 3, 4, 6, 8, 12, 16**
- Tight spacing: p-2, gap-2 (8px)
- Standard spacing: p-4, gap-4 (16px)
- Section spacing: py-6, my-8 (24px, 32px)
- Major sections: py-12 (48px)

### Mobile-First Grid
- **Container**: max-w-md mx-auto px-4 (optimized for phone screens)
- **Cards**: Full width with rounded-xl edges
- **Multi-column grids**: grid-cols-2 for metric cards, grid-cols-7 for calendar

---

## Component Library

### Navigation
- **Bottom Tab Bar**: Fixed position with 3 tabs (Dashboard, Calendar, Settings)
- Icons from Heroicons (outline style)
- Active state: Primary color with filled icon variant
- Height: h-16 with safe-area-inset padding

### Dashboard Components
**Today's Status Card**:
- Large card showing current date, quick log buttons
- Green checkmark icons for completed logs, gray outline for pending
- CTA buttons: "Log Scalp" and "Log Wash" prominently displayed

**Metric Cards**:
- 2x2 grid layout for itch, flakes, oiliness, shedding
- Large numeric value at top, label below, mini sparkline trend
- Color-coded: green (good), yellow (moderate), red (concerning)

**Weekly Chart Section**:
- Line chart for continuous metrics (itch, oiliness)
- Bar chart for discrete metrics (flakes, shedding, wash frequency)
- Subtle grid lines, data points emphasized

### Data Entry Forms
**Sliders**:
- Range sliders with visible value display above thumb
- Track: h-2 rounded-full, thumb: w-6 h-6 with shadow
- Step indicators below for reference (0, 5, 10 for itch)
- Color gradient on active track from primary to success/warning based on value

**Numeric Input**:
- Large tap target input with +/- buttons flanking
- Monospace font for number display, text-center
- Increment buttons: rounded-full, size 12

**Notes Field**:
- Expandable textarea, starts at 3 rows
- Placeholder text: "Gym, sweat, stress, diet changes..."
- Character counter: text-xs in corner (optional 200 char limit)

**Wash Toggle**:
- Large toggle switch (iOS-style)
- Label: "Shampooed/Showered today"
- Visual feedback with haptic-like animation on toggle

### Calendar View
**Month Calendar Grid**:
- Compact 7-column grid for days of week
- Current day: bold border, primary color ring
- Logged days: small colored dot indicators (blue: scalp, green: wash, dual: both)
- Empty days: subtle gray background
- Tap to view or edit that day's logs

**Date Entry Modal**:
- Slides up from bottom (Material Design bottom sheet)
- Shows selected date prominently
- All input controls in scrollable content
- "Save" FAB button at bottom right

### Settings
**Notification Controls**:
- Two time picker rows with icons (sunrise/moon)
- Toggle switches to enable/disable each reminder
- Test notification button

**Data Management**:
- Export data button (downloads JSON)
- Import data file picker
- Clear all data (with confirmation)

---

## Visual Treatments

### Elevation & Shadows
- Cards: shadow-sm with subtle border in light, shadow-md in dark
- Active/Selected states: shadow-lg with lift effect
- Modal/Bottom sheets: shadow-2xl

### Animations
**Minimal & Purposeful**:
- Page transitions: slide fade (200ms ease-out)
- Toggle/checkbox: bounce spring (150ms)
- Chart data load: stagger fade-in (300ms total)
- Success states: gentle scale pulse (100ms)

### Micro-interactions
- Slider drag: value tooltip follows thumb
- Data saved: green checkmark fade-in with subtle scale
- Reminder set: bell icon shake animation
- Empty states: gentle illustration with helpful text

---

## Accessibility & Polish

### Touch Optimization
- All buttons minimum 44x44px tap target
- Adequate spacing between interactive elements (min 8px)
- Swipe gestures for calendar navigation

### States & Feedback
- Loading: skeleton screens for charts/data
- Empty: friendly illustrations with actionable CTAs
- Error: inline validation with clear recovery steps
- Success: unobtrusive confirmation toasts

### Dark Mode Consistency
- All inputs with proper dark surface backgrounds (220 12% 15%)
- Slider tracks visible in both modes
- Chart grid lines: subtle contrast in both themes
- Form fields with clear focus rings (primary color, 2px)

---

## Images & Icons

**Icons**: Heroicons (outline for inactive, solid for active states)
- Dashboard: ChartBarIcon, CalendarIcon, Cog6ToothIcon
- Metrics: SparklesIcon (itch), ScaleIcon (flakes), DropletIcon (oil), ArrowTrendingDownIcon (shedding)
- Actions: PlusIcon, CheckIcon, BellIcon

**No hero image needed** - this is a utility app focused on quick data entry, dashboard should show actionable content immediately.