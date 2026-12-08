# WheresMyHostel.com

India's document-verified, zero-brokerage student hostel & PG discovery platform.

## Key Features
- **Clean White Modern UI**: High-contrast editorial white interface tailored for students and parents, featuring custom architectural visuals, crisp tabular pricing, and responsive layouts.
- **Smart Student Search & Map View**: Filter verified hostels by State, District, City, College/Coaching Hub, Gender Category, Monthly Budget, Sharing Type, and Amenities, with interactive List & India Hub Map views.
- **Transparent Move-In Cost Estimator**: Real-time breakdown of Monthly Rent + Optional Mess Charges + Refundable Security Deposit + ₹0 Brokerage.
- **Direct Parent Sharing & Live Visit Booking**: Schedule either an **In-Person Campus Visit** or **Live WhatsApp Video Tour**, call/WhatsApp verified owners directly, or forward formatted hostel summaries to parents in one click.
- **Side-by-Side Hostel Comparison**: Compare up to 3 hostels simultaneously on rent, mess charges, deposit, vacant beds, and campus distance.
- **Owner & Manager Portal**: Live vacant bed counter (`-1` / `+1` / `Mark Full`), occupancy progress bars, photo presets & local image upload, student enquiry management, and encrypted Govt ID + PAN Card KYC submission.
- **Admin Compliance Portal**: Review owner KYC documents, approve/reject listings, purge sensitive files per retention policy, review user feedback, and inspect the audit log.

## Clean Project Structure
```text
wheresmyhostel/
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
├── public/
│   ├── images/                    # Bundled bright hostel & hero visuals
│   ├── CNAME.example              # Custom domain template (wheresmyhostel.com)
│   ├── favicon.svg                # Brand icon
│   └── robots.txt
├── src/
│   ├── assets/illustrations/      # BrandLogo, HeroGraphic, TrustGraphics, IndiaHubMap
│   ├── components/
│   │   ├── common/                # Toast, Badge, EmptyState
│   │   ├── hostels/               # HostelCard, HostelFilters, HostelDetailsModal, CompareModal
│   │   ├── layout/                # Navbar, Footer, CompareFloatingBar
│   │   └── modals/                # AuthModal, FeedbackModal, LegalModal
│   ├── data/mockData.js           # Demo datasets, hubs & FAQs
│   ├── services/firebase.js       # Optional Firebase cloud sync via Vite .env
│   ├── utils/                     # formatters.js & localStorage persistence
│   ├── views/                     # HomeView, ExploreView, Student/Owner/Admin Dashboards
│   ├── App.jsx                    # Main router & state orchestrator
│   ├── index.css                  # Tailwind + custom UI styles
│   └── main.jsx                   # App entry point
├── .env.example                   # Template for Firebase env keys
├── DEPLOYMENT.md                  # Step-by-step GitHub & wheresmyhostel.com guide
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Quick Local Run
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for a step-by-step guide to upload this repository to GitHub, publish it live for free on GitHub Pages, and connect your custom domain **`wheresmyhostel.com`** once purchased.
