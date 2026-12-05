# QA Manual Testing Results

| Test Case | Status | Notes |
| :--- | :---: | :--- |
| Open all routes from Navbar and internal links | ✅ Pass | React Router navigates seamlessly without full reloads. |
| Refresh product details page and verify persistence | ✅ Pass | Dynamic `:id` routing maintains correct data on reload. |
| Search for existing and non-existing products | ✅ Pass | Empty state UI displays correctly when no match is found. |
| Apply multiple filters, then clear them | ✅ Pass | Category and sorting filters combine correctly; clear button resets state. |
| Add product to cart, then refresh the page | ✅ Pass | `CartContext` successfully syncs and restores from Local Storage. |
| Attempt to add quantity greater than stock | ✅ Pass | State validations strictly prevent exceeding `stockQuantity`. |
| Update quantity and remove item from cart | ✅ Pass | `ConfirmDialog` intercepts deletion; totals recalculate dynamically. |
| Complete checkout with correct & missing data | ✅ Pass | Form validation triggers errors; success clears the cart. |
| Login as customer and attempt to open `/admin` | ✅ Pass | `ProtectedRoute` blocks access and renders 403 Unauthorized view. |
| Login as admin and open dashboard | ✅ Pass | Dashboard loads successfully with mock statistics and inventory. |
| Test UI on Desktop (1440px), Tablet (768px), Mobile (390px) | ✅ Pass | CSS Grid and Flexbox handle responsive resizing flawlessly. |
| Navigate using keyboard and verify Focus states | ✅ Pass | Accessibility standards maintained; focus outlines are visible. |
| Run `npm run build` and verify success | ✅ Pass | Build completes with 0 errors. |