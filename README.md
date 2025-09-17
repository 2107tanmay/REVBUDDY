# Revbuddy - Hotel Review Analytics Platform

A comprehensive hotel review analytics website that aggregates reviews from multiple sources and provides actionable insights for improvement.

## Features

- 🏨 **Multi-Source Review Aggregation** - Collect reviews from TripAdvisor, Google, Booking.com, and more
- 📊 **Advanced Analytics** - Sentiment analysis, trend tracking, and performance metrics
- 🤖 **AI-Powered Insights** - Get actionable improvement recommendations
- 📈 **Visual Dashboard** - Interactive charts and data visualizations
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 📄 **Export Reports** - Download detailed analysis reports

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started

### Prerequisites

Make sure you have the following installed on your system:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com/)

### Installation & Setup

1. **Clone or Download the Project**
   
   If you have the project files, extract them to a folder. If you have a Git repository:
   ```bash
   git clone <repository-url>
   cd revbuddy
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   
   The application will be available at: `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure

```
revbuddy/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx
│   │   ├── ReviewSources.tsx
│   │   ├── SentimentAnalysis.tsx
│   │   ├── ImprovementRecommendations.tsx
│   │   ├── ReviewTrends.tsx
│   │   └── LoadingSpinner.tsx
│   ├── data/
│   │   └── mockData.ts      # Sample data for testing
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
└── README.md               # This file
```

## How to Use

1. **Search for a Hotel**: Enter a hotel name in the search bar
2. **View Analytics**: See comprehensive review analysis from multiple sources
3. **Check Sentiment**: Review positive, neutral, and negative feedback breakdown
4. **Get Recommendations**: View AI-powered improvement suggestions
5. **Track Trends**: Monitor rating changes over time
6. **Export Data**: Download reports for further analysis

### Sample Hotels to Try

- "Marriott Downtown"
- "Hilton Garden Inn"
- Any other hotel name (will generate sample data)

## Customization

### Adding Real API Integration

To connect real review APIs, modify the `handleSearch` function in `src/App.tsx`:

```typescript
const handleSearch = async (query: string) => {
  setIsLoading(true);
  
  try {
    // Replace with actual API calls
    const response = await fetch(`/api/hotels/${query}`);
    const data = await response.json();
    setHotelData(data);
  } catch (error) {
    console.error('Error fetching hotel data:', error);
  }
  
  setIsLoading(false);
};
```

### Styling Customization

The project uses Tailwind CSS. You can customize colors, spacing, and components by:

1. Modifying `tailwind.config.js` for global theme changes
2. Updating component classes in individual `.tsx` files
3. Adding custom CSS in `src/index.css`

## Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder, ready for deployment to any static hosting service.

### Deploy to Popular Platforms

- **Vercel**: Connect your Git repository and deploy automatically
- **Netlify**: Drag and drop the `dist` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions to build and deploy
- **AWS S3**: Upload the `dist` folder contents to an S3 bucket

## Troubleshooting

### Common Issues

1. **Port already in use**: If port 5173 is busy, Vite will automatically use the next available port
2. **Node version**: Make sure you're using Node.js 18 or higher
3. **Dependencies**: If you encounter issues, try deleting `node_modules` and running `npm install` again

### Getting Help

If you encounter any issues:
1. Check the browser console for error messages
2. Ensure all dependencies are installed correctly
3. Verify Node.js version compatibility
4. Check that all files are in the correct locations

## License

This project is for educational and demonstration purposes.