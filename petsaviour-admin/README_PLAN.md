# Pet Saviour Admin Panel - Development Plan

This document outlines the step-by-step roadmap for building the Pet Saviour Admin Panel. 
The project is built on a modern stack: **Next.js 16 (App Router), React 19, Tailwind CSS v4, Zustand (State Management), React Hook Form + Zod, and TanStack React Query.**

## Phase 1: Authentication & Core Layout 🔐
- [ ] **Authentication Flow**:
  - Implement Login Page UI for Admin (`src/app/login/admin/page.tsx`).
  - Implement Login Page UI for Vendor Staff (`src/app/login/vendor-staff/page.tsx`).
  - Integrate login forms with the API and update the Zustand `auth.store.ts`.
  - Add route protection middleware to secure `/admin`, `/vendor`, and `/staff` routes.
- [ ] **Dashboard Shell & Navigation**:
  - Build the main Admin Layout (`src/app/admin/layout.tsx`).
  - Create a responsive Sidebar Navigation component highlighting active routes.
  - Create a Top Header (User Profile Dropdown, Notifications, Theme Toggle).

## Phase 2: Core Entity Management (CRUD) 📦
Build out the primary data management tables and forms.
- [ ] **Vendors Management** (`src/features/admin/vendors` & `src/app/admin/vendors`):
  - List view (Data Table with pagination, filtering, searching).
  - Create/Edit Vendor forms.
- [ ] **Catalogs Management**:
  - Manage product/service catalogs offered.
- [ ] **Orders & Approvals**:
  - Interface to view and manage customer orders and system approvals.
- [ ] **Coupons & Subscriptions**:
  - Interfaces for managing active promotions and vendor subscriptions.

## Phase 3: API Integration & Global State 🔌
- [ ] **API Client Setup**:
  - Configure robust Axios instances with interceptors for attaching auth tokens and handling global errors (e.g., 401 unauthenticated redirects).
- [ ] **Data Fetching Strategy**:
  - Standardize API calls using React Query hooks for fetching, creating, updating, and deleting records.

## Phase 4: Polish & Refinement ✨
- [ ] **UI/UX Enhancements**:
  - Refine loading states (skeletons, spinners).
  - Improve empty states and error boundaries.
  - Ensure cohesive styling using custom Tailwind configurations and Radix UI/shadcn components.
- [ ] **Testing & Optimization**:
  - Review accessibility and responsive design.

---
*Created as a reference guide for the development process.*
