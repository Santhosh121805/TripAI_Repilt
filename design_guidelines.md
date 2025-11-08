# TripAI Design Guidelines

## Design Approach
**Reference-Based Strategy**: Drawing from WhatsApp's conversational simplicity, Airbnb's trust-building aesthetics, and modern AI chat interfaces (ChatGPT/Claude). The design balances accessibility-first principles with the visual richness expected in travel applications.

## Core Design Principles
1. **Conversational Clarity**: Chat-first interface that feels natural and unintimidating
2. **Accessible by Default**: Every interaction must work via text, voice, and haptic feedback
3. **Trust Through Transparency**: Clear pricing, live data indicators, direct booking links
4. **Progressive Disclosure**: Show only relevant results based on query intent

---

## Typography
- **Primary Font**: Inter (Google Fonts) - clean, highly legible for chat interfaces
- **Hierarchy**:
  - Hero/Landing Headlines: text-5xl to text-6xl, font-bold
  - Chat Messages: text-base (user) and text-sm (AI responses)
  - Result Card Titles: text-lg font-semibold
  - Pricing: text-2xl font-bold
  - Labels/Metadata: text-xs to text-sm, font-medium

---

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Chat message spacing: space-y-4
- Result card padding: p-6
- Section padding: py-12 (mobile), py-20 (desktop)
- Container max-width: max-w-4xl for chat, max-w-7xl for landing sections

---

## Component Library

### Landing Page Structure (Pre-Chat)
1. **Hero Section** (h-screen):
   - Full-width hero image showing diverse travelers using phones/speaking
   - Centered headline + tagline overlay with blurred background button
   - Primary CTA: "Start Planning Your Trip" (leads to chat)
   - Accessibility badge: "Voice & Touch Enabled"

2. **How It Works** (3-column grid on desktop):
   - Icon + Title + Description cards
   - Features: Voice Input, Smart Search, Instant Booking

3. **Use Cases** (2-column split):
   - Left: Screenshot of chat interface in action
   - Right: List of example queries with checkmarks

4. **Accessibility Showcase**:
   - Vibration/voice/screen reader icons
   - Stats on inclusive design impact

5. **Footer**:
   - Google Sign-in button
   - Quick links
   - Accessibility statement

### Chat Interface (Main App)

**Layout**:
- Fixed top header: Logo + Mode indicators (Flight/Train/Bus/Hotel/Cab icons)
- Scrollable message area: flex-1 overflow-y-auto
- Fixed bottom input bar: Voice button + Text input + Send

**Message Bubbles**:
- User messages: ml-auto, max-w-[70%], rounded-2xl rounded-br-sm
- AI responses: mr-auto, max-w-[80%], rounded-2xl rounded-bl-sm
- Padding: px-4 py-3
- Typing indicator: Animated dots (scale animation)

**Result Cards**:
- **Flight Cards**: 
  - Grid layout: Airline logo | Route details | Price | Duration
  - Layover badges if applicable
  - "Book Now" button with external link icon
  
- **Hotel Cards**:
  - Thumbnail image (16:9 ratio) | Name + Rating | Price per night | Amenities icons | Location pin

- **Train/Bus Cards**:
  - Departure/Arrival times | Class/Type | Available seats | IRCTC/RedBus link

- **Cab Cards**:
  - Provider logo | Vehicle type | ETA | Price estimate | "Book on [Platform]" button

**Card Styling**: 
- Border with subtle shadow (shadow-md)
- Hover: shadow-lg transition
- Spacing: space-y-3 internal, mb-4 between cards

### Voice & Accessibility UI

**Voice Input Button**:
- Floating action button (bottom-right when active)
- Pulsing animation during listening
- Waveform visualization overlay

**Haptic Feedback Indicators**:
- Vibration icon badge when result found
- Toast notification: "Results found (vibration sent)"

**Accessibility Panel** (toggleable):
- Screen reader mode toggle
- Vibration intensity slider
- Voice speed control

---

## Navigation & Interaction

**Mode Switching**:
- Pill-style toggle bar: All | Flights | Trains | Hotels | Buses | Cabs
- Active state: filled, inactive: outline
- Sticky below header

**Input Bar**:
- Large touch target (min-h-12)
- Voice button: Microphone icon, rounded-full
- Text input: Flexible width, placeholder changes based on mode
- Send: Arrow icon, only enabled when input exists

---

## Responsive Behavior

**Mobile (default)**:
- Single column chat
- Stacked result cards
- Bottom sheet for filters (if any)

**Desktop (lg:)**:
- Chat centered with max-w-4xl
- 2-column result cards (grid-cols-2) for hotels/flights
- Sidebar: Recent searches + Quick actions

---

## Images

**Hero Section**:
- Large hero image: Diverse group of travelers interacting via voice/mobile in airport/travel setting
- Image treatment: Subtle overlay gradient for text readability
- Style: Authentic photography, not stock-feeling

**Result Card Thumbnails**:
- Hotel images: Actual property photos (mock: use travel placeholder images)
- Flight/Train: Airline/operator logos (small, 40x40px)
- Aspect ratio: 16:9 for hotels, square for logos

**In-Chat Contextual Images**:
- Destination thumbnails appear when AI confirms location
- Small, rounded corners (rounded-lg)

---

## Animations
**Minimal & Purposeful**:
- Message appearance: Slide-up fade (duration-200)
- Typing indicator: Bounce animation on dots
- Voice listening: Pulse on microphone button
- Result card entry: Stagger fade-in (delay-100 each)
- NO scroll-triggered animations, NO parallax

---

## Unique Design Elements

**Trust Signals**:
- "Live Data" badge on flight results (small pill with green dot)
- Platform logos on "Book Now" buttons
- Last updated timestamp

**Conversational Feedback**:
- AI avatar (simple icon, not photorealistic)
- Contextual emojis in responses (✈️ for flights, 🏨 for hotels)
- Progress states: "Searching..." with animated dots

**Error/Empty States**:
- Friendly illustrations (simple line art)
- Helpful suggestions: "Try: 'Flight from Mumbai to Delhi'"

---

## Accessibility Compliance
- ARIA labels on all interactive elements
- Focus visible states (ring-2 ring-offset-2)
- Keyboard navigation for entire chat (Tab, Enter, Escape)
- Voice input alternative always visible
- High contrast mode support (inherits from system)