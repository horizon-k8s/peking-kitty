# Peking Cat Restaurant - Project Specification

## 1. Project Overview

**Project Name:** Peking Cat Restaurant (北京猫餐厅)  
**Project Type:** Full-stack Restaurant Website with Admin Dashboard  
**Core Functionality:** Bilingual Chinese restaurant website featuring cat-themed aesthetics, online ordering, reservations, and comprehensive restaurant management system  
**Target Users:** Chinese customers, tourists, food enthusiasts seeking authentic Chinese cuisine

---

## 2. UI/UX Specification

### 2.1 Layout Structure

**Public Website Pages:**
- **Header:** Fixed navigation with logo, language toggle (中文/EN), nav links, cart icon
- **Hero Section:** Full-width with animated Peking cat mascot, tagline, CTA buttons
- **Content Sections:** Card-based layouts with generous whitespace
- **Footer:** Contact info, social links, business hours, copyright

**Admin Dashboard:**
- **Sidebar:** Fixed left sidebar with navigation icons
- **Header:** Search, notifications, admin profile
- **Main Content:** Data tables, forms, charts

### 2.2 Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### 2.3 Visual Design

**Color Palette:**
- Primary Red: `#C41E3A` (Chinese Red - 了中国红)
- Secondary Gold: `#D4AF37` (Imperial Gold - 皇室金)
- Accent Black: `#1A1A1A` (Ink Black - 墨黑)
- Background Cream: `#FFF8F0` (Rice Paper - 宣纸白)
- Background Dark: `#2D2D2D` (Charcoal)
- Success Green: `#2E7D32`
- Warning Amber: `#F9A825`
- Text Primary: `#1A1A1A`
- Text Secondary: `#666666`
- Text Light: `#FFFFFF`

**Typography:**
- Headings (Chinese): `Noto Serif SC`, serif
- Headings (English): `Playfair Display`, serif
- Body: `Inter`, sans-serif
- Chinese Body: `Noto Sans SC`, sans-serif
- Logo/Accent: `ZCOOL XiaoWei` (for Chinese decorative text)

**Font Sizes:**
- H1: 48px / 3rem
- H2: 36px / 2.25rem
- H3: 24px / 1.5rem
- Body: 16px / 1rem
- Small: 14px / 0.875rem

**Spacing System:**
- Base unit: 4px
- xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px, 2xl: 48px, 3xl: 64px

**Visual Effects:**
- Box shadows: `0 4px 20px rgba(196, 30, 58, 0.15)` (red tint)
- Border radius: 8px (cards), 4px (buttons), 50% (avatars)
- Gradients: `linear-gradient(135deg, #C41E3A 0%, #8B0000 100%)`
- Animations: Fade-in (0.3s), Slide-up (0.5s), Scale (0.2s)

### 2.4 Components

**Buttons:**
- Primary: Red background (#C41E3A), white text, gold hover
- Secondary: Transparent, red border, red text
- Ghost: No border, subtle hover background

**Cards:**
- White background, subtle shadow, 8px border-radius
- Hover: Lift effect with enhanced shadow

**Forms:**
- Input fields with red focus border
- Labels above inputs
- Error states in amber

**Navigation:**
- Desktop: Horizontal menu with dropdowns
- Mobile: Slide-in drawer from right
- Active state: Red underline with gold accent

---

## 3. Functionality Specification

### 3.1 Public Website Features

**Home Page:**
- Hero section with Peking cat illustration (CSS-generated)
- Tagline in Chinese and English
- "View Menu" and "Reserve Table" CTAs
- Featured dishes carousel
- Chef story preview
- Testimonials slider
- Newsletter signup

**Menu Page:**
- Category tabs: Dim Sum, Peking Duck, Sichuan, Noodles, Desserts, Drinks
- Dish cards with: Image placeholder, name (CN/EN), description, price, "Add to Cart" button
- Filter by: Category, spicy level, dietary (vegetarian)
- Search functionality

**Reservations Page:**
- Date/time picker
- Party size selector (1-20 guests)
- Special requests textarea
- Contact info form
- Confirmation modal

**About Page:**
- Story of Peking Cat Chef (猫咪大厨)
- Restaurant philosophy
- Awards and certifications
- Team photos (placeholders)

**Contact/Location Page:**
- Embedded map placeholder
- Address in Chinese/English
- Phone, email
- Business hours
- Parking info
- Contact form

**Cart/Checkout:**
- Cart sidebar/drawer
- Item list with quantity controls
- Special instructions per item
- Order summary
- Delivery/pickup toggle
- Payment placeholder

**Reviews:**
- Star rating display
- Customer reviews list
- Write review form
- Average rating display

### 3.2 Admin Dashboard Features

**Dashboard Home:**
- Today's revenue card
- Active orders count
- Reservations today
- Pending reviews
- Revenue chart (last 7 days)

**Menu Management:**
- Full menu table with CRUD operations
- Add new dish form
- Edit dish modal
- Category management
- Price editing
- Image upload placeholder
- Dish availability toggle

**Order Management:**
- Orders table with status: New, Preparing, Ready, Completed, Cancelled
- Order details modal
- Status update actions
- Filter by status/date

**Reservation Management:**
- Reservations calendar view
- List view toggle
- Status: Confirmed, Seated, Completed, No-show
- Edit/cancel actions

**Staff Management:**
- Staff list (name, role, contact)
- Add/edit staff modal
- Roles: Manager, Chef, Server, Cashier

**Analytics:**
- Revenue by day/week/month
- Popular dishes chart
- Customer count
- Average order value

---

## 4. Technical Specification

### 4.1 Tech Stack
- **Framework:** React 18+ with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **State Management:** Zustand
- **Icons:** Lucide React
- **Date Handling:** date-fns

### 4.2 Project Structure
```
/src
  /components
    /ui (Button, Card, Input, Modal, etc.)
    /layout (Header, Footer, Sidebar)
    /common (LanguageToggle, CartIcon, etc.)
  /pages
    /public (Home, Menu, Reservations, About, Contact, Reviews)
    /admin (Dashboard, MenuManagement, Orders, Reservations, Staff, Analytics)
  /stores (Zustand stores)
  /hooks (custom hooks)
  /utils (helpers, constants)
  /types (TypeScript interfaces)
  /data (mock data)
  /i18n (translations)
```

### 4.3 Bilingual Support
- Language context with Zustand
- Translation files for Chinese/English
- Language toggle in header
- All text content bilingual

---

## 5. Acceptance Criteria

### Visual Checkpoints
- [ ] Red/gold Chinese color theme applied consistently
- [ ] Peking cat mascot visible in hero section
- [ ] All pages responsive on mobile/tablet/desktop
- [ ] Smooth animations and transitions
- [ ] Bilingual text displays correctly

### Functional Checkpoints
- [ ] Navigation between all pages works
- [ ] Menu categories filter correctly
- [ ] Add to cart updates cart state
- [ ] Reservation form submits and shows confirmation
- [ ] Admin dashboard displays all sections
- [ ] CRUD operations work in admin panels
- [ ] Language toggle switches all content

### Technical Checkpoints
- [ ] No TypeScript errors
- [ ] No console errors on load
- [ ] Build completes successfully
- [ ] All routes accessible
