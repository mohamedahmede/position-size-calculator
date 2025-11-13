# Position Size Calculator

A modern, responsive web application for calculating optimal position sizes in trading. This tool helps traders determine how many shares to trade based on their portfolio value, risk tolerance, entry price, and stop-loss level.

![Calculator Icon](app/icon.svg)

## Features

- **Position Size Calculation**: Calculate the exact number of shares to trade based on your risk management parameters
- **Risk Management**: Determine how much capital to risk per trade as a percentage of your portfolio
- **Stop-Loss Analysis**: Visualize stop-loss percentage and distance from entry price
- **Tradable vs. Exact**: See both the theoretical exact position size and the practical tradable (rounded) position size
- **Responsive Design**: Fully responsive UI that works seamlessly on mobile and desktop devices
- **Modern UI**: Beautiful dark theme with sky blue accents, optimized for trading workflows
- **Real-time Calculations**: Instant results with detailed breakdown of all metrics

## How It Works

The calculator uses the following formula to determine position size:

1. **Risk Amount** = (Portfolio Value × Risk Percentage) / 100
2. **Stop Distance** = Entry Price - Stop-Loss Price
3. **Exact Position Size** = Risk Amount / Stop Distance
4. **Exact Position Value** = Exact Position Size × Entry Price
5. **Tradable Shares** = Floor(Exact Position Size) - rounded down for whole shares
6. **Tradable Position Value** = Tradable Shares × Entry Price

### Output Metrics

- **Stop-loss %**: The percentage distance from entry to stop-loss
- **Risk Amount**: Total capital at risk for this trade (in EGP)
- **Stop Distance**: Price difference between entry and stop-loss (in EGP/share)
- **Exact Position Size**: Theoretical number of shares (decimal precision)
- **Exact Position Value**: Total cost of exact position (in EGP)
- **Tradable Shares**: Whole number of shares you can actually trade
- **Tradable Position Value**: Total cost of tradable position (in EGP)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd position-size-calcualtor
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Enter your **Portfolio Value** (total trading capital in EGP)
2. Enter your **Risk Per Trade** (percentage of portfolio you're willing to risk, e.g., 2%)
3. Enter the **Entry Price** (price per share where you plan to enter)
4. Enter the **Stop-loss Price** (price per share where you'll exit to limit losses - must be lower than entry)
5. Click **Calculate** to see the results

### Example

- Portfolio Value: 10,000 EGP
- Risk Per Trade: 2%
- Entry Price: 50.25 EGP/share
- Stop-loss Price: 48.00 EGP/share

**Result**: You should trade approximately 88 shares (tradable), risking 200 EGP (2% of portfolio).

## Technologies Used

- **Framework**: [Next.js 16](https://nextjs.org/) (React framework)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Fonts**: Geist Sans & Geist Mono (Vercel fonts)

## Project Structure

```
position-size-calcualtor/
├── app/
│   ├── homepage/
│   │   └── PositionCalculatorPage.tsx  # Main calculator component
│   ├── icon.svg                         # Favicon
│   ├── apple-icon.svg                   # Apple touch icon
│   ├── globals.css                      # Global styles
│   ├── layout.tsx                       # Root layout
│   └── page.tsx                         # Home page
├── public/                              # Static assets
├── package.json                         # Dependencies
└── README.md                            # This file
```

## Building for Production

To create a production build:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

To start the production server:

```bash
npm start
# or
yarn start
# or
pnpm start
```

## Deployment

This project can be deployed on [Vercel](https://vercel.com), [Netlify](https://netlify.com), or any platform that supports Next.js applications.

### Deploy on Vercel

The easiest way to deploy is using [Vercel Platform](https://vercel.com/new):

1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository on Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

## License

This project is private and not licensed for public use.

## Contributing

This is a private project. Contributions are not accepted at this time.

---

**Note**: This calculator is designed for educational and informational purposes. Always consult with a financial advisor before making trading decisions. The calculations are based on standard position sizing formulas but may not account for all trading costs, slippage, or market conditions.
