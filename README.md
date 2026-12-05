# BAT Techno E-Commerce Frontend

## Project Description
A responsive, modern e-commerce web interface built for BAT Techno. This phase of the project focuses strictly on the UI and global state management using local mock data. It features complete product browsing, cart management with Local Storage persistence, simulated checkout, and role-based access for customer and admin dashboards. 

**Note:** This application currently uses simulated Mock Data. In the next training phase, it will be fully integrated with the Node.js/Express REST API and Neon PostgreSQL database.

## Technologies Used
* React (via Vite)
* React Router (Client-side routing)
* Context API (Global state for Cart and Auth)
* CSS Modules (Design System and scoping)

## Prerequisites
* Node.js (v18 or higher recommended)
* npm (Node Package Manager)

## Setup and Running
1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server:**
   ```bash
   npm run dev
   ```
3. **Build for production:**
   ```bash
   npm run build
   ```

## Folder Structure
* `/src/components/` - Reusable UI elements (ProductCard, ConfirmDialog, Navbar)
* `/src/pages/` - Main route components (Home, Products, Cart, Profile, Admin)
* `/src/context/` - Global state providers (CartContext, AuthContext)
* `/src/data/` - Mock data files (products, orders)
* `/src/styles/` - Global Design System CSS variables

## Pages & Routes
* `/` - Home Page (Hero, Categories, Featured Products)
* `/products` - Product listing with search, filtering, and sorting
* `/products/:id` - Dynamic product details and stock validation
* `/cart` - Shopping cart with quantity controls and sub-totals
* `/checkout` - Form validation and simulated order placement
* `/login` & `/register` - Authentication forms
* `/profile` - Customer dashboard (Protected Route)
* `/admin` - Admin dashboard (Protected Route)
* `*` - 404 Not Found fallback

## Mock Accounts
* **Admin Access:** `admin@test.com` | Password: `password123`
* **Customer Access:** `customer@test.com` | Password: `password123`
*(No real secrets or production passwords are used in this repository).*

## Links & Deliverables
* **Live Preview:** [Insert your Vercel/Netlify preview link here]
* **Demo Video:** [Insert link to your short navigation video here]
* **Screenshots:** Reference the `/screenshots` folder for desktop, tablet, and mobile views.