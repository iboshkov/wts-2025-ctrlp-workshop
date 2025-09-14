# CTRL+P as a Service: Building Documents with Web Tech

Welcome to my workshop for WhatTheStack 2025! 👋

**When:** September 17th, 2025 | 17:30-20:30
**Where:** Base42
**Who:** Me, Ilija Boshkov

## What we're building

We're going to build a system that generates achievement unlock cards for the conference. Attendees find these cards around the venue, scan them, and unlock achievements in their conference profile.

By the end of our 3 hours together, you'll have a working document generation pipeline that actually powers part of the conference itself!

## How we'll get there

We'll build this step by step, and I promise it's more fun than it sounds:

1. **01-basic-concepts** - Let's explore what's out there (jsPDF, PDFKit, WeasyPrint) and see what works best for different situations
2. **02-puppeteer-api** - We'll build our own PDF service using Puppeteer (it's basically a robot browser!)
3. **03-templating-ejs** - Time to make things dynamic with templates that can show different data
4. **04-achievements** - The grand finale: batch processing 66 cards

## Why this stuff matters

Document generation is everywhere, and once you know how to do it well, you'll see opportunities everywhere:
- 📊 **Reports** that don't look terrible
- 🧾 **Invoices** your clients actually want to pay
- 🖼️ **Social images** for your content
- 🏆 **Certificates** for your courses or events
- 🎫 **Tickets** and conference badges
- 📄 Any kind of **document** really

## What we're actually building

Our achievement system works like this:
1. We have 66 unique unlock codes from the conference system
2. We generate HTML templates with QR codes and fancy styling
3. We convert those to print-ready PDF cards
4. We do it all in batches because who has time to do it one by one?

The cards get scattered around the venue, and attendees scan them to unlock achievements in their profiles. It's like Pokémon GO but for conferences!

## The microservices approach

Here's where it gets interesting - we're not building one big monolithic app. Instead, we're splitting this into separate services that talk to each other:

- **Templating API**: Takes data via URL parameters and fills in HTML/EJS templates. Give it `?code=abc123&id=1` and it spits out beautiful HTML
- **Puppeteer API**: Takes any URL, loads it up in a headless browser, and turns it into a PDF. It's like having a robot that takes screenshots, but fancier
- **Our client app**: Just tells Puppeteer which template URL to render - Puppeteer then calls the templating service itself to get the HTML

The flow is: Client → Puppeteer → Templating → back to Puppeteer → PDF to Client. It's like a chain reaction!

Why split it up like this? Because it's way easier to work with, test, and debug when each piece has one job and does it well. Plus, you get to see how modern web services actually work together!

## Prerequisites

- Node.js (version 20+)
- Docker and Docker Compose (for the required services)
- TypeScript

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the required services using Docker Compose (from the parent directory):
```bash
docker-compose up -d
```

This starts:
- **Puppeteer service** (port 3001): PDF rendering service
- **Templating service** (port 3002): EJS template service

3. Create a `rendered/` directory for output PDFs:
```bash
mkdir rendered
```

## Usage

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

## How It Works

1. **Input**: The system reads achievement unlock URLs from `achievements.txt`
2. **Processing**:
   - Extracts unlock codes from URLs
   - Processes achievements in batches of 10 (configurable)
   - For each achievement, converts the HTML template to printable PDF card using the Puppeteer service
3. **Output**: Saves scannable PDF cards as `rendered/achievement-{id}.pdf`

## Configuration

- **Batch Size**: Currently set to 10 concurrent PDF generations (line 19 in `src/render.ts`)
- **Services**:
  - Template service: `http://localhost:3000`
  - Renderer service: `http://localhost:3002`
- **PDF Format**: defaults to A5 (configurable in the renderer URL)

## File Structure

```
04-achievements/
├── src/
│   └── render.ts           # Main application logic
├── achievements.txt        # Input file with achievement unlock URLs
├── rendered/              # Output directory for generated unlock cards
├── package.json           # Project dependencies and scripts
└── tsconfig.json          # TypeScript configuration
```

## Dependencies

- **axios**: HTTP client for API requests
- **typescript**: TypeScript compiler
- **ts-node**: TypeScript execution environment

## API Endpoints Used

- **Template Service**: `GET /template/achievement?code={code}&id={id}` - any query params are interpolated into the template data
- **Renderer Service**: `GET /render?url={templateUrl}&format=A5`

## Workshop Takeaways

By completing this project, participants gain hands-on experience with:

- **🏗️ Building document renderers** - From basic PDFs to complex layouts
- **🔧 Templating systems** - Dynamic content with EJS/Handlebars
- **🐳 Dockerized services** - Production-ready deployment strategies
- **⚖️ Technology trade-offs** - Choosing the right tool for each use case
- **📦 Batch processing** - Scaling document generation for real applications
- **🔗 Service integration** - Connecting templating and rendering services

## Error Handling

The application includes basic error handling for HTTP requests and file operations. Failed PDF generations will log errors but won't stop the batch processing.

---

*Part of WhatTheStack 2025*