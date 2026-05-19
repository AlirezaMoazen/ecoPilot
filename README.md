<p align="center">
  <img src="docs/screenshots/home.png" alt="ecoPilot Home" width="250" />
</p>

<h1 align="center">🌱 ecoPilot</h1>

<p align="center">
  <strong>AI-powered smart energy management for your home</strong>
</p>

<p align="center">
  <img alt="Expo SDK" src="https://img.shields.io/badge/Expo_SDK-54-blue?logo=expo" />
  <img alt="React Native" src="https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript" />
  <img alt="License" src="https://img.shields.io/badge/License-MIT-green" />
  <img alt="Platform" src="https://img.shields.io/badge/Platform-iOS%20%7C%20Android%20%7C%20Web-lightgrey" />
</p>

---

## 💡 The Idea

**ecoPilot** is a smart energy management prototype that transforms how households interact with their electricity consumption. Inspired by the European energy crisis and rising electricity costs, ecoPilot envisions a future where AI-driven insights help families save money and reduce their carbon footprint — without sacrificing comfort.

The concept is built around three core pillars:

1. **Real-time Awareness** — A beautiful energy gauge and device-level monitoring give you instant visibility into your home's power draw.
2. **AI-Powered Optimization** — Smart suggestions analyze usage patterns and electricity price fluctuations to recommend the optimal time to run appliances (e.g., shifting washing to off-peak hours at €0.06/kWh instead of peak at €0.35/kWh).
3. **Automated Scheduling** — Set-and-forget automations like "Night Mode" that automatically turn off standby devices at bedtime, saving up to €8.50/month.

> **Note:** This is a high-fidelity UI/UX prototype with simulated data. It demonstrates the complete user experience and interaction design — no backend or hardware integration is included.

---

## 📱 Screenshots

<p align="center">
  <img src="docs/screenshots/home.png" alt="Home Dashboard" width="230" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/devices.png" alt="Device Management" width="230" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/schedule.png" alt="Smart Schedule" width="230" />
</p>

<p align="center">
  <em>Home Dashboard · Device Management · Smart Schedule</em>
</p>

### 🎬 Live Demo

> A screen recording of ecoPilot running natively on an iPhone via Expo Go:

https://github.com/user-attachments/assets/demo.mp4

<details>
<summary>Can't see the video? Click here</summary>

Download the demo video directly: [demo.mp4](docs/screenshots/demo.mp4)

</details>

---

## ✨ Features

| Feature | Description |
|---|---|
| **Energy Gauge** | Real-time circular gauge showing current power draw (kW) with segmented blue-to-lime gradient |
| **Device Cards** | Per-device monitoring with 24h sparkline charts, room labels, and ON/OFF toggle switches |
| **AI Insights** | Smart suggestions like "Shift to Off-Peak", "Optimize AC Temperature", anomaly detection |
| **Electricity Pricing** | Live electricity price chart highlighting cheapest hours for heavy appliance usage |
| **Smart Automations** | Pre-built automations (Night Mode, Off-Peak Charging, Smart Heating) with toggle controls |
| **Monthly Summary** | Track monthly kWh usage, cost, and savings progress toward your goal |
| **Learning System** | AI learning progress indicator showing pattern recognition completion |
| **Dark Mode** | Premium dark navy theme with glassmorphism card design |
| **Cross-Platform** | Runs on iOS, Android, and Web from a single codebase |

---

## 🏗️ Tech Stack

| Technology | Purpose |
|---|---|
| [Expo](https://expo.dev/) (SDK 54) | Cross-platform React Native framework |
| [React Native](https://reactnative.dev/) (0.81) | Native mobile UI |
| [TypeScript](https://www.typescriptlang.org/) (5.9) | Type safety |
| [Expo Router](https://docs.expo.dev/router/) (v6) | File-based navigation |
| [React Navigation](https://reactnavigation.org/) | Bottom tab navigation |
| [Reanimated](https://docs.swmansion.com/react-native-reanimated/) | Smooth animations |

---

## 📂 Project Structure

```
ecoPilot/
├── app/                    # Screens (file-based routing)
│   ├── _layout.tsx         # Root layout with EcoProvider + theme
│   ├── modal.tsx           # Modal screen
│   └── (tabs)/             # Tab navigator
│       ├── _layout.tsx     # Tab bar configuration
│       ├── index.tsx       # 🏠 Home — Energy gauge + stats
│       ├── devices.tsx     # 📱 Devices — Device list + filters
│       ├── insights.tsx    # 🧠 Insights — AI suggestions + weekly chart
│       ├── schedule.tsx    # ⏰ Schedule — Price chart + automations
│       └── settings.tsx    # ⚙️ Settings — Profile + configuration
├── components/             # Reusable UI components
│   ├── AutomationCard.tsx  # Automation toggle card
│   ├── DeviceCard.tsx      # Device card (full + compact variants)
│   ├── EnergyGauge.tsx     # Circular energy gauge (pure Views, no SVG)
│   ├── FilterChips.tsx     # Horizontal filter chip selector
│   ├── InsightCard.tsx     # AI insight suggestion card
│   └── StatCard.tsx        # Stat card with trend indicators
├── constants/
│   ├── theme.ts            # Design system (colors, spacing, radii)
│   └── mockData.ts         # Simulated device + energy data
├── store/
│   └── EcoContext.tsx      # Global state management (React Context)
├── assets/                 # App icons, splash screen, images
├── app.json                # Expo configuration
├── package.json            # Dependencies
└── tsconfig.json           # TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Expo Go](https://expo.dev/go) app on your mobile device (iOS or Android)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ecoPilot.git
cd ecoPilot

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running on Your Device

1. Install the **Expo Go** app from the [App Store](https://apps.apple.com/app/expo-go/id982107779) or [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent).
2. Ensure your phone and computer are on the **same Wi-Fi network**.
3. Scan the QR code from your terminal with:
   - **iOS:** The Camera app
   - **Android:** The Expo Go app
4. The app will load natively on your device!

> **Tip:** If you're behind a corporate/university firewall, use `npx expo start --tunnel` to create a secure tunnel (requires a free [ngrok](https://ngrok.com/) account).

### Running on Web

Press `w` in the terminal after starting the dev server, or visit `http://localhost:8081` in your browser.

---

## 🎨 Design System

ecoPilot uses a custom dark-mode-first design system defined in [`constants/theme.ts`](constants/theme.ts):

| Token | Value | Usage |
|---|---|---|
| `navyBg` | `#1B2838` | Primary background |
| `blue` | `#4A90D9` | Accent, interactive elements |
| `lime` | `#A8E06C` | Success, active states, savings |
| `lemon` | `#F7E94A` | Warnings, electricity price |
| `danger` | `#FF6B6B` | Alerts, high usage |
| `cardBgSolid` | `#22344A` | Card backgrounds |

All components use **glassmorphism-inspired cards** with subtle blue borders (`rgba(74, 144, 217, 0.12)`) for a cohesive, premium look.

---

## 🤝 Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with 🌱 and ⚡
</p>
