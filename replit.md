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
The chatbot is powered by **Groq** (Mixtral 8x7B model) through Replit's AI Integrations with OpenRouter. The integration:
- Uses Groq's fast inference
- Managed API key through Replit (no additional setup needed)
- Built into the ChatWidget component
- Responds to queries about manufacturing capabilities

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
