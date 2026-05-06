# EduBroadcast – Content Broadcasting System

A production-ready SaaS-grade frontend dashboard built for an educational platform, enabling teachers to upload broadcasting content and allowing principals to moderate (approve/reject) the submissions. The application also includes a dynamic Live Broadcasting interface.

## 🚀 Tech Stack

This project was built adhering strictly to modern frontend paradigms:

- **Framework**: React.js SPA powered by [Vite](https://vitejs.dev/) & React Router DOM
- **Styling**: [Tailwind CSS v3.4](https://tailwindcss.com/)
- **Server State & Data Fetching**: [TanStack Query v5](https://tanstack.com/query/latest) (React Query)
- **Form Management**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) validation
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **API Client**: [Axios](https://axios-http.com/)

---

## 🏗️ Project Architecture & Rules

The codebase follows a strict architectural standard designed for scalability and separation of concerns:

- **No API Calls inside Components:** All data fetching logic is fully abstracted into the `src/services/` layer.
- **Server State Management:** `react-query` hooks (`src/hooks/useContent.js`, `useApprovals.js`) act as the bridge between services and UI, handling caching, refetching, and loading states.
- **Client State Management:** Handled natively with React Context (`AuthContext.jsx`) and local storage for persisted authentication.
- **Fully Reusable Components:** Found under `src/components/ui/` (Button, Modal, Input, Table, Card, Badges, Loaders).
- **Graceful Error Handling:** Integrated with Axios interceptors and `react-hot-toast` for global toast notifications.

---

## 📁 Folder Structure

```text
content-broadcasting-system/
├── src/
│   ├── app/                    # React Router Page Components
│   │   ├── login/              # Login Page
│   │   ├── teacher/            # Teacher Dashboard, Upload, My Content
│   │   ├── principal/          # Principal Dashboard, Pending, All Content
│   │   └── live/[teacherId]/   # Public Live Polling Broadcasting Page
│   │
│   ├── components/             # Reusable UI Architecture
│   │   ├── dashboard/          # Layout, Sidebar, FilterBar, ContentTable
│   │   ├── forms/              # UploadForm, LoginForm, RejectModal
│   │   └── ui/                 # Buttons, Modals, Inputs, Cards, Loaders
│   │
│   ├── context/                # Context Providers (AuthContext)
│   ├── hooks/                  # Custom Hooks & React Query Mappers
│   ├── lib/                    # Axios Interceptor Client & Mock Data Store
│   ├── services/               # Pure API Fetching Abstractions
│   └── utils/                  # Zod Schemas & Helper Functions
```

---

## 🛠️ Setup & Local Development

This application features a built-in **Mock API layer**. It automatically intercepts service requests and simulates network delays and validations entirely in memory. **No backend is required to run and test this UI.**

### 1. Installation

Navigate into the project directory and install the dependencies:

```bash
cd content-broadcasting-system
npm install
```

### 2. Environment Variables

The project comes with an `.env.local` file already set up:
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_USE_MOCK=true
```
*(Keep `VITE_USE_MOCK=true` to utilize the built-in mock responses.)*

### 3. Start Development Server

```bash
npm run dev
```
Navigate to `http://localhost:5173` (or the port Vite provides) in your browser.

---

## 🔑 Demo Credentials

Since the application is running in mock mode, use the following credentials to explore the different dashboards:

**Teacher Account:**
- **Email:** `teacher@school.edu`
- **Password:** `password123`

**Principal Account:**
- **Email:** `principal@school.edu`
- **Password:** `password123`

---

## ✨ Features Implemented

1. **Teacher Panel:**
   - **Upload:** Fully functional drag-and-drop file support with preview, Zod validation (checking file type and 10MB limit), and animated progress bars.
   - **My Content:** Paginated sortable tables filtering through uploaded content dynamically, viewing individual content via detailed Modals.
2. **Principal Panel:**
   - **Moderation:** Dedicated tabs to view *Pending* content and *All* content. Modal-driven approval and rejection forms (requiring a typed rejection reason).
3. **Public Live Broadcaster:**
   - Automatically polls the backend every 10 seconds for newly approved content.
   - Reads the `rotationDuration` property to automatically loop through live slides using `Framer Motion` AnimatePresence.
4. **Design Aesthetics:**
   - Polished dark mode UI with glassmorphism styles, dynamic glow backdrops, and `cubic-bezier(0.4, 0, 0.2, 1)` smooth layout transitions.
