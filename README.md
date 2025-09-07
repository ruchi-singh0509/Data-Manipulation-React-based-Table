# Data Table Project

## Overview

This project is a React-based interactive data table component that provides advanced features for data visualization and manipulation. The table offers sorting, filtering, pagination, and column management capabilities, making it a versatile tool for displaying and interacting with tabular data.

## Features

### 1. Data Display
- Responsive table layout that works across different screen sizes
- Customizable column visibility
- Formatted display of different data types (dates, currency, status badges)

### 2. Sorting
- Single-column sorting (click on column header)
- Multi-column sorting (right-click on column header)
- Clear sorting functionality

### 3. Filtering
- Filter by specific column or across all columns
- Real-time filtering as you type
- Status-specific filtering

### 4. Pagination
- Configurable items per page
- Page navigation controls
- Display of current page information

### 5. UI Components
- Status indicators with color-coded badges
- Clear Filters & Sorting button that activates when filters or sorting are applied
- Column visibility management through dropdown menu

## Project Structure

```
data-table/
├── public/                # Public assets
├── src/                   # Source files
│   ├── components/        # React components
│   │   └── DataTable.js   # Main data table component
│   ├── styles/            # CSS styles
│   │   └── DataTable.css  # Styles for data table
│   ├── App.js             # Main application component
│   ├── data.json          # Sample data for the table
│   └── index.js           # Application entry point
└── package.json           # Project dependencies and scripts
```

## How to Use

### Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```
5. Open your browser and navigate to `http://localhost:3000`

### Navigating the Application

#### Basic Navigation
- The table displays data with pagination controls at the bottom
- Use the pagination controls to navigate between pages of data

#### Sorting Data
- Click on any column header to sort by that column (ascending/descending)
- Right-click on column headers to add multi-column sorting
- The sort order is indicated by arrows (↑ for ascending, ↓ for descending)
- For multi-column sort, numbers indicate the sort priority

#### Filtering Data
1. Select a specific column from the dropdown or keep "All Columns" selected
2. Type your filter text in the input field
3. The table will automatically update to show only matching records
4. For status columns, type the exact status (e.g., "active", "pending", "inactive")

#### Managing Columns
- Click the "Manage Columns" dropdown to show/hide specific columns
- Checked items are visible columns

#### Clearing Filters and Sorting
- The "Clear Filters & Sorting" button becomes active (changes color) when any filter or sort is applied
- Click this button to reset all filters and sorting to their default state

## Customization

The data table can be customized by:

1. Modifying the `data.json` file to include your own data
2. Adjusting the styling in `DataTable.css`
3. Extending the `DataTable.js` component to add additional functionality

## Technical Implementation

The project is built using:
- React for UI components and state management
- React Bootstrap for styling and UI components
- CSS for custom styling
- JavaScript array methods for sorting and filtering operations

Key React concepts used:
- Functional components with hooks
- useState for state management
- useEffect for side effects and derived state
- Conditional rendering

## License

This project is open source and available under the MIT License.

## Author

Ruchi Singh