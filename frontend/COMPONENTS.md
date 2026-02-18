# Frontend Components Documentation

This document describes all the reusable components available in the frontend application.

## Component Structure

```
src/components/
├── Dashboard/
│   ├── SummaryCard.jsx          - Summary statistics cards
│   ├── CategoryChart.jsx         - Pie chart for category breakdown
│   ├── CategoryDetails.jsx       - Category breakdown list
│   ├── YearlyTrendChart.jsx      - Line chart for yearly trends
│   └── index.js                  - Export index
├── Expenses/
│   ├── ExpenseForm.jsx           - Form for adding/editing expenses
│   ├── ExpenseTable.jsx          - Table displaying expenses
│   ├── ExpenseFilters.jsx        - Filters and sorting
│   └── index.js                  - Export index
├── Categories/
│   ├── CategoryForm.jsx          - Form for adding/editing categories
│   ├── CategoryGrid.jsx          - Grid display of categories
│   └── index.js                  - Export index
├── Admin/
│   ├── UserStats.jsx             - Admin statistics cards
│   ├── UserTable.jsx             - User management table
│   └── index.js                  - Export index
├── Common/
│   ├── PrivateRoute.jsx          - Protected route wrapper
│   ├── AdminRoute.jsx            - Admin-only route wrapper
│   ├── ThemeToggle.jsx           - Dark mode toggle button
│   ├── Pagination.jsx            - Reusable pagination component
│   ├── LoadingSpinner.jsx        - Loading state indicator
│   ├── ErrorAlert.jsx            - Error message component
│   ├── SuccessAlert.jsx          - Success message component
│   └── index.js                  - Export index
└── Layout/
    ├── Navbar.jsx                - Top navigation bar
    ├── Sidebar.jsx               - Side navigation menu
    ├── Footer.jsx                - Footer component
    └── index.js                  - Export index
```

## Component Descriptions

### Dashboard Components

#### SummaryCard

Displays a statistic card with title, amount, icon, and optional trend information.

**Props:**

- `title` (string) - Card title
- `amount` (string) - Amount to display
- `subtitle` (string) - Subtitle text
- `icon` (component) - Icon component from lucide-react
- `trend` (string) - Trend percentage
- `trendDirection` (string) - 'up' or 'down'

#### CategoryChart

Pie chart visualization of expense breakdown by category.

**Props:**

- `data` (array) - Array of category objects with amount
- `title` (string) - Chart title

#### CategoryDetails

List view of category breakdown with amounts and percentages.

**Props:**

- `categories` (array) - Array of category objects

#### YearlyTrendChart

Line chart showing expense trends across the year.

**Props:**

- `data` (array) - Monthly trend data
- `year` (number) - Year being displayed

### Expense Components

#### ExpenseForm

Form for creating and editing expenses.

**Props:**

- `formData` (object) - Form data object {amount, description, category, date}
- `setFormData` (function) - Setter for form data
- `categories` (array) - Available categories
- `onSubmit` (function) - Submit handler
- `onCancel` (function) - Cancel handler
- `editingId` (string) - ID of expense being edited (if any)

#### ExpenseTable

Table displaying expenses with edit/delete actions.

**Props:**

- `expenses` (array) - Array of expense objects
- `onEdit` (function) - Edit button handler
- `onDelete` (function) - Delete button handler

#### ExpenseFilters

Filter and sort controls for expenses.

**Props:**

- `categories` (array) - Available categories
- `filterMonth` (number) - Current month filter
- `setFilterMonth` (function) - Month filter setter
- `filterYear` (number) - Current year filter
- `setFilterYear` (function) - Year filter setter
- `filterCategory` (string) - Category filter
- `setFilterCategory` (function) - Category filter setter
- `sortBy` (string) - Sort field
- `setSortBy` (function) - Sort setter
- `setPage` (function) - Page setter

### Category Components

#### CategoryForm

Form for creating and editing categories.

**Props:**

- `formData` (object) - Form data {name, color, icon}
- `setFormData` (function) - Form data setter
- `onSubmit` (function) - Submit handler
- `onCancel` (function) - Cancel handler
- `editingId` (string) - ID being edited (if any)

#### CategoryGrid

Grid display of user's custom categories.

**Props:**

- `categories` (array) - Category objects
- `onEdit` (function) - Edit handler
- `onDelete` (function) - Delete handler
- `onCreateFirst` (function) - Create first category handler

### Admin Components

#### UserStats

Statistics cards for admin dashboard.

**Props:**

- `analytics` (object) - Analytics data object

#### UserTable

Table for managing user accounts.

**Props:**

- `users` (array) - User objects
- `onChangeRole` (function) - Role change handler
- `onToggleStatus` (function) - Status toggle handler
- `onDelete` (function) - Delete handler

### Common Components

#### PrivateRoute

Wrapper component for protecting routes that require authentication.

**Usage:**

```jsx
<PrivateRoute>
  <Dashboard />
</PrivateRoute>
```

#### AdminRoute

Wrapper component for admin-only routes.

**Usage:**

```jsx
<AdminRoute>
  <AdminPanel />
</AdminRoute>
```

#### ThemeToggle

Button to toggle between light and dark modes.

**Props:**

- None - Uses ThemeContext internally

#### Pagination

Reusable pagination controls.

**Props:**

- `page` (number) - Current page
- `pages` (number) - Total pages
- `total` (number) - Total items
- `limit` (number) - Items per page
- `onPageChange` (function) - Page change handler

#### LoadingSpinner

Shows a loading indicator.

**Props:**

- `message` (string) - Loading message (default: "Loading...")

#### ErrorAlert

Displays error messages.

**Props:**

- `message` (string) - Error message
- `onClose` (function) - Close handler

#### SuccessAlert

Displays success messages.

**Props:**

- `message` (string) - Success message
- `onClose` (function) - Close handler

### Layout Components

#### Navbar

Top navigation bar with logo, menu links, and user info.

**Props:**

- None - Uses useNavigate and useAuth hooks

#### Sidebar

Side navigation menu (mobile-friendly).

**Props:**

- `isOpen` (boolean) - Whether sidebar is open
- `onClose` (function) - Close handler

#### Footer

Page footer with links and company info.

**Props:**

- None

## Usage Examples

### Using Dashboard Components

```jsx
import {
  SummaryCard,
  CategoryChart,
  YearlyTrendChart,
} from "../components/Dashboard";

export default function Dashboard() {
  return (
    <>
      <SummaryCard
        title="Monthly Total"
        amount="$1,234.56"
        subtitle="5 expenses"
      />
      <CategoryChart data={categoryData} title="Category Breakdown" />
      <YearlyTrendChart data={trendData} year={2024} />
    </>
  );
}
```

### Using Pagination

```jsx
import { Pagination } from "../components/Common";

export default function ExpenseList() {
  const [page, setPage] = useState(1);

  return (
    <>
      {/* Table content */}
      <Pagination
        page={page}
        pages={totalPages}
        total={total}
        limit={10}
        onPageChange={setPage}
      />
    </>
  );
}
```

### Using Alert Components

```jsx
import { ErrorAlert, SuccessAlert, LoadingSpinner } from "../components/Common";

export default function Form() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  return (
    <>
      {loading && <LoadingSpinner message="Saving..." />}
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}
      {success && (
        <SuccessAlert message={success} onClose={() => setSuccess(null)} />
      )}

      {/* Form content */}
    </>
  );
}
```

## Best Practices

1. **Import from index files** - Use index.js exports for cleaner imports

   ```jsx
   // Good
   import { SummaryCard, CategoryChart } from "../components/Dashboard";

   // Avoid
   import SummaryCard from "../components/Dashboard/SummaryCard";
   ```

2. **Prop drilling** - Use Context API for deeply nested data

   ```jsx
   // Use AuthContext and ThemeContext for global state
   const { user } = useAuth();
   const { isDark } = useTheme();
   ```

3. **Component reusability** - Keep components focused and reusable

   ```jsx
   // Good - Single responsibility
   <ErrorAlert message={error} onClose={handleClose} />

   // Avoid - Too many props
   <Form allTheProps={{...}} />
   ```

4. **Styling consistency** - Use Tailwind utility classes consistently
   ```jsx
   // Use predefined component CSS classes
   <button className="btn-primary">Save</button>
   <div className="card">Content</div>
   ```

## Customization

All components use Tailwind CSS and are fully customizable. To modify component styling:

1. Edit the component's JSX to update classes
2. Customize Tailwind config in `tailwind.config.js`
3. Add custom CSS in `index.css`

## Contributing

When adding new components:

1. Create the component file in appropriate folder
2. Add comprehensive JSDoc comments
3. Add prop types/TypeScript if available
4. Update the index.js export file
5. Add to this documentation
