# Did Sansar Get a Parking Fine Today? 🚗💸

A fun and playful React + TypeScript web application to track Sansar's daily parking fine adventures! This app features a humorous approach to monitoring parking violations with colorful animations, funny taglines, and comprehensive historical tracking.

## Features 🎉

### Main Page
- **Big Headline**: "Did Sansar Get a Parking Fine Today?" with playful styling
- **Two Large Buttons**: 
  - YES 😱 (with funny shake animation)
  - NO 🎉 (with funny shake animation)
- **Fine Amount Input**: When YES is clicked, enter the fine amount (e.g., $120)
- **Local Storage**: All data is automatically saved to browser's localStorage
- **Probability Calculator**: Shows the likelihood of getting a fine based on recent history

### Historical Records
- **30-Day Calendar**: Visual calendar showing the last 30 days
- **Date Details**: Click any date to see if Sansar got fined and how much
- **Funny Messages**: "Sansar escaped today 🏃‍♂️💨" for dates with no data
- **Recent Activity**: Scrollable list of the last 10 records

### Design Features
- **Playful UI**: Fun and colorful design with cartoon-style buttons
- **Responsive**: Works perfectly on mobile and desktop
- **Animations**: Bouncy buttons, shake effects, and smooth transitions
- **Emojis**: Throughout the interface for humor (🚗💸😅)
- **Custom Fonts**: Baloo and Fredoka for a playful look

### Statistics & Fun Facts
- **Total Fines Counter**: Rolling counter of all fines paid
- **Total Amount**: Sum of all fine amounts
- **Fine Rate**: Percentage of days with fines
- **Days Escaped**: Count of days without fines
- **Random Taglines**: Different funny messages on each page load

## Technology Stack 🛠️

- **React 18** with TypeScript
- **TailwindCSS** for styling
- **LocalStorage** for data persistence
- **Custom animations** and transitions
- **Responsive design** with mobile-first approach

## Getting Started 🚀

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd parking_fine
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## Project Structure 📁

```
src/
├── components/
│   ├── TodayResult.tsx      # Main YES/NO buttons and fine input
│   ├── History.tsx          # Calendar and historical records
│   ├── FineProbability.tsx  # Probability calculator
│   └── TotalFines.tsx       # Total fines counter
├── utils/
│   ├── storage.ts           # LocalStorage management
│   └── funnyTaglines.ts     # Collection of funny taglines
├── types/
│   └── index.ts             # TypeScript interfaces
├── App.tsx                  # Main application component
├── App.css                  # Custom styles
└── index.css               # Global styles with TailwindCSS
```

## How to Use 📖

1. **Record Today's Result**:
   - Click "YES" if Sansar got a parking fine today
   - Enter the fine amount when prompted
   - Click "NO" if Sansar escaped without a fine

2. **View History**:
   - Click the "History" tab
   - Browse the 30-day calendar
   - Click any date to see details
   - View recent activity at the bottom

3. **Check Statistics**:
   - View total fines and amounts on the right sidebar
   - See probability calculations
   - Check fun stats like fine rate and days escaped

## Data Storage 💾

All data is stored locally in the browser's localStorage under the key `sansar-parking-fines`. The data structure includes:

```typescript
interface FineRecord {
  date: string;           // YYYY-MM-DD format
  gotFine: boolean;       // Whether a fine was received
  amount?: number;        // Fine amount (if applicable)
  timestamp: number;      // Unix timestamp
}
```

## Customization 🎨

### Adding New Funny Taglines
Edit `src/utils/funnyTaglines.ts` to add more humorous taglines:

```typescript
export const funnyTaglines: FunnyTagline[] = [
  { text: "Your new funny tagline", emoji: "🎭" },
  // ... existing taglines
];
```

### Changing Colors
Modify the TailwindCSS classes in components or update the color scheme in `tailwind.config.js`.

### Adding New Animations
Define new animations in `tailwind.config.js` and use them in components.

## Browser Compatibility 🌐

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing 🤝

Feel free to contribute to this project by:
- Adding new funny taglines
- Improving animations
- Adding new features
- Fixing bugs
- Improving the UI/UX

## License 📄

This project is open source and available under the MIT License.

## Fun Facts 😄

- The app uses 15 different funny taglines that rotate randomly
- Probability calculations are based on the last 30 days of data
- The calendar shows emojis for quick visual reference (💸 for fines, ✅ for escapes)
- All animations are CSS-based for smooth performance
- The design is fully responsive and works on all device sizes

---

**Made with ❤️ for Sansar's parking adventures** 🚗💸😅
