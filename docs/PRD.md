# Product Requirement Document (PRD)

**Project Name:** EduNaija (Placeholder Name)
**Repository:** `pin4eva/SMS`
**Target Audience:** Nursery, Primary, and Secondary Schools in Nigeria
**Phase:** MVP (Single-Tenant) with architecture prepared for Multi-Tenancy
**Date:** 2025-12-04

## 1. Executive Summary

The goal is to build a robust, scalable, and localized School Management System (SMS) tailored to the specific administrative and academic needs of Nigerian schools. The system will digitize operations, streamline record-keeping, manage fees, and automate result processing in a format familiar to the Nigerian educational system (C.A. + Exam structure).

## 2. Technical Stack

### Backend (`/api`)

* **Framework:** NestJS (Node.js framework)
* **Language:** TypeScript
* **Database:** PostgreSQL (Relational integrity required for financial/academic records)
* **ORM:** Prisma
* **Authentication:** Passport.js (JWT Strategy)
* **PDF Engine:** Puppeteer or React-PDF (server-side generation for Results and ID Cards)

### Frontend (`/frontend`)

* **Framework:** React
* **Build Tool:** Vite
* **Language:** TypeScript
* **Routing:** TanStack Router (Type-safe routing)
* **State Management:** TanStack Query (React Query) for server state; Context API for UI state.
* **UI Library:** **Mantine v7** (Core, Hooks, Dates, Notifications)
* **Styling:** **Tailwind CSS** (Utility classes) + Mantine styles
* **Data Grid:** **Mantine React Table** (for advanced sorting, filtering, and pagination)

### Documentations (`/docs`)

## 3. User Interface (UI) & User Experience (UX)

### 3.1 Design Philosophy

* **Density:** Compact. Admin interfaces must maximize data visibility without excessive whitespace.
* **Navigation:** **Sidebar Navigation (Collapsible)**. Vertical navigation to accommodate growing feature lists (Students, Staff, Finance, Settings, etc.) without cluttering the header.
* **Theme:**
  * **Primary Color:** **Deep Blue** (`#1c7ed6`) or **Emerald Green** (to signify growth/education).
  * **Background:** Light Gray (`#f8f9fa`) for the main content area to create contrast with white data cards.
* **Typography:** **Inter** or **Plus Jakarta Sans** for high legibility of numbers and tables.

### 3.2 Key UI Components

* **Dashboard:** Card-based layout showing quick stats (Total Students, Fees Owing, Upcoming Events).
* **Data Tables:** Utilizing `Mantine React Table`. Must support:
  * Global search (e.g., find a student by name or Reg No).
  * Export to CSV/Excel.
  * Row actions (Edit, Delete, View Profile).
* **Forms:**
  * Use `Mantine use-form` for validation.
  * Modals/Drawers for quick actions (e.g., "Add Payment") to avoid page reloads.
  * Comboboxes with search for selecting Classes, Subjects, or Students.

## 4. User Roles

1. **Super Admin:** Full system access, configuration of school details (term dates, grade scales).
2. **Administrator/Principal:** Access to staff management, financial reports, and academic oversight.
3. **Teacher/Form Master:** Attendance taking, C.A. and Exam score entry, report card comments.
4. **Bursar/Accountant:** Fee collection, invoice generation, expense tracking.
5. **Parent/Student (Future Phase):** View-only access for results and bills.

## 5. Key Features

### 5.1. Academic Structure & Configuration (Nigerian Context)

* **Sessions & Terms:** Manage Academic Sessions (e.g., 2025/2026) and Terms (1st, 2nd, 3rd).
* **Classes & Arms:** Support for Nigerian structures (e.g., JSS 1, JSS 1A, JSS 1 Gold).
* **Subject Management:**
  * Core subjects vs. Electives.
  * Assigning teachers to specific subjects in specific classes.

### 5.2. Student Information System (SIS)

* **Admission:** Digital form capturing Surname, First name, Guardian info, LGA/State of Origin, Genotype, Blood Group.
* **Status:** Active, Graduated, Suspended, Transferred.
* **Promotion Logic:** Bulk promotion wizard to move students to the next class/session.
* **ID Card Generation:**
  * Template-based generation of Student ID Cards.
  * Include: Student Photo, Name, Class, Reg No, Blood Group, Emergency Contact.
  * Export as PDF (Individual or Bulk Class Print).

### 5.3. Assessment & Result Computation

* **Grading System:** Configurable weights (e.g., CA 1: 10%, CA 2: 10%, Exam: 60%).
* **Broadsheet View:** A "master sheet" utilizing the Data Grid to view all scores across a class before publishing.
* **Report Card Generation (PDF):**
  * **Visual:** Replicates standard Nigerian report cards (Table of scores, Psychomotor rating 1-5).
  * **Output:** High-quality PDF download and print capability.

### 5.4. Financial Management (Bursary)

* **Fee Setup:** Configure fees per class (Tuition, PTA, Sport, Lesson, Development Levy).
* **Discount/Scholarship:** Apply waivers to specific students.
* **Payments:** Record offline payments (Cash/Transfer) and generate digital receipts.
* **Debtors List:** Dedicated view of students owing fees, with "Block Result Access" functionality.

## 6. Data Models (High-Level Prisma Schema Concepts)

### School Configuration

* `Session`: { id, name, startDate, endDate, currentTerm }
* `ClassLevel`: { id, name (e.g., JSS1) }
* `ClassArm`: { id, name (e.g., A, B, Gold), classLevelId }

### Users

* `User`: { id, email, passwordHash, role }
* `Student`: { id, regNumber, firstName, lastName, parentPhone, classArmId, photoUrl, bloodGroup }
* `Staff`: { id, userId, designation }

### Academics

* `Subject`: { id, name, isCore }
* `Assessment`: { id, studentId, subjectId, termId, ca1, ca2, exam, total }

### Finance

* `FeeItem`: { id, name, amount, classLevelId, termId }
* `Transaction`: { id, studentId, amountPaid, paymentMethod, date }

## 7. Roadmap

### Phase 1 (Single Tenant MVP)

* **Core Admin:** Manual onboarding, School Configuration.
* **SIS:** Student Admission, **ID Card Generation**.
* **Academics:** Subject assignments, Score Entry, Result Computation, Report Card PDF.
* **Finance:** Fee setup, Payment recording, Receipt generation.
* **UI:** Implementation of Mantine Shell, Sidebar, and Data Tables.

### Phase 2 (Enhanced Features)

* Inventory management (School uniforms, books).
* CBT (Computer Based Test) module for internal tests.
* Parent Portal (View-only access).

### Phase 3 (Multi-Tenancy)

* Refactor Prisma schema to include `schoolId` (Tenant Isolation).
* Super-Super Admin dashboard to manage subscriptions.
* Subdomain routing (e.g., `kingscollege.edunaija.com`).

## 8. Non-Functional Requirements

* **Performance:** Result generation for a class of 50 students < 5 seconds.
* **Accessibility:** Forms should be keyboard navigable.
* **Offline Tolerance:** Frontend should handle poor connectivity gracefully (TanStack Query caching).
* **Security:** Strict Role-Based Access Control (RBAC) to prevent unauthorized grade changes.
