# 🌙 Eid Salami
> **The modern tradition.** Send, receive, and celebrate Eid with digital Eidi envelopes in a luxurious, interactive web application.
![Eid Salami App Banner](https://placehold.co/1200x400/0B0F19/FCD34D?text=Eid+Salami+App)
> 
## 📖 Overview

**Eid Salami** reimagines the age-old tradition of giving "Eidi" (gift money) for the digital era. Built with a **mobile-first** philosophy and a stunning **"Modern Luxury" dark theme**, this app transforms simple financial transactions into a festive, memorable experience.
Whether you are sending a heartfelt gift to a distant relative or playfully "requesting" Eidi from your favorite uncle, Eid Salami makes it seamless, beautiful, and fun.

## ✨ Key Features

### 💼 Core Wallet & Dashboard
- **Live Balance Tracking**: Real-time updates to your "Salami Balance" powered by React Context.
- **Transaction History**: Beautifully simulated transaction log with "Sent" and "Received" statuses.
- **Glassmorphic UI**: Intricate use of blurs, gradients, and noise textures for a premium feel.

### 💸 Send Salami (The Experience)

- **Visual Envelope Selection**: Choose from 3 premium envelope designs:
  - **Royal Gold**: For the grand gestures.
  - **Classic Green**: Timeless and elegant.
  - **Modern Cream**: Minimalist and chic.
- **Personalized Notes**: Attach a heartfelt message to your digital envelope.
- **Payment Simulation**: Seamless mock payment flow supporting multiple methods (Balance, bKash, Nagad, Cards).
- **Interactive Success**: Gratifying animations and confetti effects upon successful transfer.

### 🥺 Request Eidi (Fun "Beg" Mode)

- **Urgency Slider**: Set the tone of your request from *Polite* to *Casual* to *Desperate*.
- **Dynamic QR Card**: Generate a stylish QR code card to share with family.
- **Shareable Links**: Copy unique payment links to send via WhatsApp or Messenger.

### 💳 Public Payment Page

- **Cinematic Design**: A dedicated, deeply immersive page for payers (e.g., Uncles/Aunts) to send money without logging in.
- **Massive Typography**: High-contrast design focusing on the generosity of the amount.
- **Instant Simulation**: Payments made here instantly reflect in the user's dashboard simulation.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context API
- **Fonts**: Geist Sans & Geist Mono

## 🎨 Design System: "Modern Luxury"

The app moves away from flat, corporate designs to a deep, atmospheric aesthetic.
- **Palette**: Midnight Navy (`#0B0F19`), Amber Gold (`#FCD34D`), and Emerald/Rose accents.
- **Textures**: Subtle noise overlays and glowing gradient orbs.
- **Motion**: Fluid page transitions and micro-interactions.

## 🚀 Getting Started
Follow these steps to run the project locally on your machine.

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
### Installation
1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/eid-salami.git
    cd eid-salami
    ```
2.  **Install dependencies**
    ```bash
    npm install
    # or
    yarn install
    ```
3.  **Run the development server**
    ```bash
    npm run dev
    # or
    yarn dev
    ```
4.  **Open the app**
    Visit `http://localhost:3000` in your browser to see the application.
## 📂 Project Structure
```bash
salami/
├── app/                  # Next.js App Router pages
│   ├── layout.tsx        # Root layout with global styles
│   ├── page.tsx          # Landing page
│   ├── dashboard/        # Main user wallet view
│   ├── send/             # Multi-step sending flow
│   ├── beg/              # "Request Eidi" page
│   ├── pay/              # Public payment page [dynamic]
│   ├── leaderboard/      # Top gifters ranking
│   └── envelope/         # View received envelopes
├── components/           # Reusable UI components (Navbar, etc.)
├── context/              # TransactionContext (Global State)
└── public/               # Static assets (images, svgs)
```
## 🔮 Future Roadmap
- [ ] **Backend Integration**: Connect to a real database (Supabase/Firebase) to persist transactions.
- [ ] **Authentication**: Add user login/signup with NextAuth.
- [ ] **Real Payments**: Integrate actual payment gateways (Stripe/SSLCommerz).
- [ ] **Social Features**: Leaderboards based on real data and friend lists.

## 🤝 Contributing
Contributions are welcome! If you have ideas for new envelope designs or features, feel free to open an issue or submit a pull request.
## 📄 License
This project is licensed under the MIT License.
---
*Eid Mubarak! 🌙*