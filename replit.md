# K D Precision LLP Website

## Overview
A React + Vite website for K D Precision LLP, a Pune-based manufacturer specializing in CNC Turned Components, Job Work, and Industrial Fasteners. Features an AI chatbot powered by Groq.

## Project Structure
- `kd-precision/` - Main project directory
  - `App.tsx` - Main application component with routing
  - `index.tsx` - React entry point
  - `index.html` - HTML template
  - `vite.config.ts` - Vite configuration (port 5000)
  - `components/` - Reusable React components (Navbar, Footer, ChatWidget)
  - `pages/` - Page components (Home, About, Products, Contact, Admin)
  - `services/` - Service files (AI service, storage service)
  - `images/` - Image assets

## Tech Stack
- React 19
- Vite 6
- TypeScript
- Tailwind CSS
- Lucide React (icons)
- OpenAI SDK (for Groq integration via OpenRouter)

## AI Chatbot
The chatbot is powered by **Groq** (Mixtral 8x7B model) using your own API key. The integration:
- Uses Groq's fast inference for real-time responses
- API key stored securely in Replit Secrets (GROQ_API_KEY)
- Built into the ChatWidget component (floating button in bottom-right)
- Responds to queries about manufacturing capabilities and products

### Setup Instructions

To use the chatbot with your Groq API key:

1. Get a Groq API key:
   - Visit https://console.groq.com/keys
   - Sign up or log in
   - Create an API key

2. Add the key to Replit:
   - In Replit, go to Secrets (lock icon on left sidebar)
   - Add a new secret: `GROQ_API_KEY` = your API key
   - The app will automatically use it

3. Test the chatbot:
   - Click the chat bubble in the bottom-right corner
   - Type a question about CNC manufacturing, bolts, or K D Precision
   - The chatbot will respond using Groq AI

## Development
Run the development server:
```bash
cd kd-precision && npm run dev
```
The app runs on port 5000.

## Build
```bash
cd kd-precision && npm run build
```
