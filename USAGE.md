# ExpenseTracker - Usage Guide

## Overview
ExpenseTracker is a modern, professional expense tracking web application built with Next.js 14, TypeScript, and Tailwind CSS. It helps you manage your personal finances by tracking expenses, categorizing spending, and providing insightful analytics.

## Getting Started

### Installation & Setup
1. Navigate to the project directory:
   ```bash
   cd expense-tracker
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:3000`

## Features

### 🏠 Dashboard
- **Summary Cards**: View total spending, monthly spending, top category, and categories used
- **Quick Add**: Add expenses directly from the dashboard
- **Category Chart**: Visual pie chart of spending by category
- **Recent Expenses**: See your latest 5 expenses

### ➕ Add Expense
- Form validation ensures data quality
- Date picker with maximum date restriction (can't add future expenses)
- Six predefined categories: Food, Transportation, Entertainment, Shopping, Bills, Other
- Currency input with proper formatting

### 📋 Expenses
- **Complete List**: View all your expenses in chronological order
- **Search**: Find expenses by description, category, or amount
- **Advanced Filters**: Filter by category, date range
- **Edit**: Click the edit icon to modify any expense
- **Delete**: Remove expenses with confirmation dialog
- **Export**: Download your filtered expenses as CSV

### 📊 Analytics
- **Monthly Trend**: Line chart showing spending trends over the last 6 months
- **Category Breakdown**: Bar chart of spending by category
- **Top Categories**: Ranked list with percentages
- **Summary Statistics**: Key metrics and averages

## Usage Tips

### Adding Your First Expense
1. Go to the Dashboard or Add Expense page
2. Enter the amount (e.g., 25.50)
3. Add a description (e.g., "Lunch at cafe")
4. Select a category
5. Choose the date (defaults to today)
6. Click "Add Expense"

### Managing Expenses
- **Edit**: From the Expenses page, click the edit icon next to any expense
- **Delete**: Click the trash icon and confirm deletion
- **Search**: Use the search bar to find specific expenses
- **Filter**: Use advanced filters to narrow down by category or date range

### Exporting Data
- Go to the Expenses page
- Apply any filters if needed
- Click the download icon to export as CSV

### Understanding Analytics
- **Monthly Trend**: Shows how your spending changes over time
- **Category Breakdown**: Identifies where most of your money goes
- **Top Categories**: Helps prioritize budget adjustments

## Data Storage
- All data is stored locally in your browser's localStorage
- Data persists between sessions but is device-specific
- No data is sent to external servers - everything stays private

## Mobile Experience
The app is fully responsive and works great on:
- Desktop computers
- Tablets
- Mobile phones

## Browser Compatibility
Works in all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Troubleshooting

### Data Not Saving
- Ensure JavaScript is enabled
- Check if localStorage is available in your browser
- Private/incognito mode may have limitations

### Charts Not Loading
- Ensure you have expenses data
- Try refreshing the page
- Check browser console for any errors

### Performance
- The app handles thousands of expenses efficiently
- If performance degrades, consider exporting and clearing old data

## Advanced Features

### Keyboard Shortcuts
- Tab through form fields efficiently
- Enter to submit forms
- Escape to cancel editing

### Data Management
- Export data regularly as backup
- Categories are fixed but cover most expense types
- Descriptions support any text for detailed tracking

## Support
This is a demo application. For issues or feature requests, refer to your development team.

---

**Built with**: Next.js 14, TypeScript, Tailwind CSS, Recharts, Lucide Icons