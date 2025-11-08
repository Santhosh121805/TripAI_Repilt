# TripAI - Smart Travel Companion

## Overview
TripAI is an AI-powered multimodal travel assistant that helps users book flights, trains, buses, cabs, and hotels through a conversational interface with voice input and accessibility features.

## Current Implementation Status

### ✅ Completed Features

#### 1. Authentication Flow
- **Google Sign-In** integration ready (OAuth setup needed)
- Email/password registration and login forms
- Proper authentication state management

#### 2. Landing Page with Accessibility Settings
- Hero section with call-to-action
- Feature showcase for all travel modes (Flights, Hotels, Trains, Buses, Cabs)
- **Visible Accessibility Controls**:
  - Haptic feedback toggle
  - Vibration intensity slider (with test button)
  - Voice speed control slider
- Why Choose TripAI section
- Trust and security messaging

#### 3. Smart Chat Interface
- WhatsApp-style message bubbles
- AI typing indicator with animated dots
- Voice input button with pulsing animation
- Dark mode toggle
- **Smart Mode Filtering**:
  - When you say "flight" → shows only flights
  - When you say "hotel" → shows only hotels
  - When you say "train" → shows only trains
  - Automatically switches based on query intent

#### 4. Travel Result Cards
All cards include direct booking links to actual platforms:

- **Flights**: Books on MakeMyTrip (with search parameters)
- **Hotels**: Books on Goibibo (location-based URLs)
- **Trains**: Books on IRCTC booking page
- **Buses**: Books on RedBus (route-specific URLs)
- **Cabs**: Books on Uber/OLA web booking pages

#### 5. Accessibility Features
- **Haptic Feedback**: Vibration triggers when results are found
- **Voice Input**: Ready for Web Speech Recognition API
- **Audio Controls**: Voice speed adjustments
- **Responsive Design**: Mobile-first approach

### 🔧 Ready for Backend Integration

The following features need API integration:

1. **Groq API** (LLaMA 3): Natural language query understanding
   - Parse user intent (flight/hotel/train/bus/cab)
   - Extract locations, dates, and preferences
   - Generate conversational responses

2. **Amadeus API**: Live flight data
   - Real-time pricing
   - Flight schedules
   - Airline information

3. **Google OAuth**: Authentication
   - User sign-in/sign-up
   - Profile management
   - Session handling

### 📝 Mock Data Notes
All components marked with `// todo: remove mock functionality` contain placeholder data that will be replaced when APIs are connected.

### 🎯 User Flow
1. **Auth Page** → User signs in with Google or email
2. **Landing Page** → Shows features + accessibility settings
3. **Chat Interface** → User asks questions, gets smart filtered results
4. **Book** → Clicks "Book Now" → Redirects to actual booking platform

### 🚀 Next Steps
1. Set up environment variables for API keys:
   - `GROQ_API_KEY`
   - `AMADEUS_CLIENT_ID`
   - `AMADEUS_CLIENT_SECRET`
2. Implement Web Speech Recognition API for voice input
3. Connect Groq API for AI query understanding
4. Integrate Amadeus API for live flight data
5. Set up Google OAuth for authentication

## Tech Stack
- **Frontend**: React + TypeScript + Vite
- **UI**: TailwindCSS + shadcn/ui
- **Routing**: Wouter
- **State**: React Hooks + TanStack Query
- **Backend**: Express + TypeScript
- **APIs**: Groq (AI), Amadeus (Flights), Google OAuth

## Design System
- **Primary Color**: Blue (#4A90E2) - Trust and travel
- **Font**: Inter - Clean and accessible
- **Components**: All using shadcn/ui with proper accessibility
- **Animations**: Subtle and purposeful (typing indicator, voice button pulse)
