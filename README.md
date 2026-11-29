# Bolta Bahi — Voice-First Digital Ledger for Indian Repair Shops

**Bolta Bahi** ("Speaking Ledger") is a mobile-first, voice-powered job card and ledger web application built for Indian small repair and service businesses—including **mobile repair technicians, tailors, two-wheeler mechanics, cobblers, and scrap dealers**.

Instead of navigating complex accounting software or typing on small keyboards, shopkeepers can speak naturally in their own language (e.g., *"Ramesh, Redmi screen repair, ₹800 advance, ready Friday"*) and convert their spoken note into a structured, trackable customer job card in seconds.

---

## Key Features

### 1. Voice-First Job Card Creation (Gemini Flash AI)
- **Natural Multilingual Voice Parsing**: Powered server-side by `gemini-3.1-flash-lite` (`POST /api/parse-job`) to extract customer name, phone number (matching known shop customers automatically), item/service, trade category, total price, advance paid, balance due, status, and promised delivery date.
- **Browser Speech Recognition + Simulated Voice Fallback**: Uses the Web Speech API (`en-IN`, `hi-IN`, `ta-IN`, `mr-IN`, `bn-IN`, `te-IN`) when available, and automatically provides realistic simulated voice dictation when microphone recognition is unavailable in a browser or demo environment.
- **Typed Fallback & Quick-Draft Timeout Guard**: Includes a direct text box and one-tap **Help & Tips** example phrases on the Home Dashboard, plus a fast timeout recovery path so live presentations never stall if the upstream AI call takes too long.

### 2. Multi-Language Interface (6 Indian Languages)
- Visible language selector in the top bar and Settings (**More**) supporting:
  - **English** (Default)
  - **Hindi** (`हिन्दी`)
  - **Tamil** (`தமிழ்`)
  - **Marathi** (`मराठी`)
  - **Bengali** (`বাংলা`)
  - **Telugu** (`తెలుగు`)
- Translates navigation, dashboard cards, job statuses, WhatsApp customer updates, voice sample prompts, and read-back confirmations.

### 3. Trade Preset Switcher
- Switch between **All Trades**, **Mobile Repair**, **Tailor**, **Mechanic**, **Cobbler**, and **Scrap Dealer** right from the Home Dashboard.
- Dynamically filters dashboard metrics and recent jobs, adapts **Help & Tips** spoken examples, and supplies trade context to the AI parser.

### 4. Interactive Job Card Management
- **Clear Money Summary**: Displays Total Cost, Advance Paid, and Balance Due in large `₹` tabular figures without complicated accounting jargon.
- **Status & Payment Controls**: One-tap segmented status toggle (**In Progress**, **Ready**, **Delivered**), **Mark Ready** button, and **Record Payment** modal with quick-fill balance presets.
- **Regional Voice Read-Back (`Read Aloud`)**: Speaks back job confirmation details via Gemini TTS (`gemini-3.8-flash-lite-tts`, `POST /api/tts`) with instant browser `speechSynthesis` fallback.
- **Digital Receipt & Scannable UPI QR Code**: Generates a printable receipt with a live NPCI-standard `upi://pay` QR code for the exact remaining balance (`anilrepair@upi` or custom shop UPI ID).
- **WhatsApp Customer Updates**: Pre-filled, localized WhatsApp status & balance message preview with one-click copy and `wa.me` deep link.

### 5. Jobs, Customers & Daily Cash Report
- **Jobs Screen**: Instant search across customer names, phone numbers, job IDs, and items, with filters for **All**, **In Progress**, **Ready**, and **Pending Payment**.
- **Customers Screen**: Automatically aggregates customer history, total jobs, total spend, pending balance, and one-tap **Call** / **WhatsApp** actions.
- **Daily Cash Report & CSV Export**: Summarizes today's total billed, collected advances, pending dues, and jobs by trade, with one-tap **Copy Summary** and **Export CSV Report** (`.csv` download).

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide React icons, `qrcode` for dynamic UPI QR generation
- **Backend**: Node.js + Express (`server.ts`) serving Vite middleware in development and `dist/` in production
- **AI & Speech**: `@google/genai` SDK (`gemini-3.1-flash-lite` for structured JSON job extraction, `gemini-3.8-flash-lite-tts` for regional WAV speech synthesis)
- **Persistence**: Local browser storage (`localStorage`) seeded with realistic Indian repair shop demo records

---

## Project Structure

```text
├── server.ts                        # Express server + Vite dev middleware + /api/parse-job & /api/tts
├── index.html                       # Entry HTML, metadata, and Google Fonts (Plus Jakarta Sans, DM Sans, JetBrains Mono)
├── src/
│   ├── App.tsx                      # Root application state, screen routing, and localStorage persistence
│   ├── types.ts                     # TypeScript interfaces for JobCard, CustomerRecord, TradePreset, LanguageCode
│   ├── i18n.ts                      # 6-language UI translations, trade voice samples, WhatsApp & read-aloud builders
│   ├── data/demoData.ts             # Initial realistic sample jobs across Indian repair trades
│   ├── utils/format.ts              # INR formatting, date helpers, UPI URI builder, CSV export, quick-draft fallback
│   └── components/
│       ├── Navigation.tsx           # TopBar (brand + language selector), mobile BottomNav, desktop sidebar
│       ├── HomeDashboard.tsx        # Namaste Anil greeting, Tap to Speak CTA, Help & Tips modal, Trade switcher, summary cards
│       ├── VoiceEntryScreen.tsx     # Animated mic recorder, SpeechRecognition + simulated voice + typed fallback
│       ├── JobCardScreen.tsx        # Job details, edit mode, status selector, Record Payment, Read Aloud, WhatsApp & Receipt triggers
│       ├── ReceiptQrModal.tsx       # Printable digital receipt with live scannable UPI QR code
│       ├── DailyCashModal.tsx       # Today's cash & trade breakdown + CSV export
│       ├── JobsScreen.tsx           # Searchable and filterable job cards list
│       ├── CustomersScreen.tsx      # Customer ledger, pending dues, expandable job history, Call/WhatsApp links
│       ├── MoreScreen.tsx           # Editable shop name & UPI ID, language grid, voice tips, demo reset
│       └── StatusIndicator.tsx      # Accessible icon + text status display
└── .env.example                     # Environment variable template
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/parse-job` | Sends spoken/typed transcript, UI language, active trade, and known customers to `gemini-3.1-flash-lite` and returns structured job card JSON (`7.5s` timeout guard). |
| `POST` | `/api/tts` | Generates WAV audio confirmation using `gemini-3.8-flash-lite-tts` (`4.5s` timeout guard with browser speech fallback). |

---

## Running Locally

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and set your Gemini API key:
   ```env
   GEMINI_API_KEY="your_gemini_api_key"
   ```

3. **Start the development server** (runs Express + Vite on port `3000`)
   ```bash
   npm run dev
   ```

4. **Build and run for production**
   ```bash
   npm run build
   npm start
   ```

---

## Demo Walkthrough Tips

1. On the **Home Dashboard**, tap **Help & Tips** and select *"Add job for Ramesh, screen repair, 500 rupees."* (or tap **Tap to Speak** to test voice recording).
2. Tap **Create Job Card** to see Gemini Flash convert the phrase into a structured job card.
3. On the **Job Card** screen, tap **Read Aloud** to hear spoken confirmation, **Receipt & UPI QR** to view the scannable payment QR code, or **Send WhatsApp Update** to preview the localized customer message.
4. Switch languages from the top-right dropdown (`Hindi`, `Tamil`, `Marathi`, `Bengali`, `Telugu`) or switch trades (**Tailor**, **Mechanic**, **Cobbler**, **Mobile Repair**, **Scrap Dealer**) on the Home Dashboard.
5. Open **Daily Cash Report** from the Home Dashboard to view today's totals and download the CSV report.
