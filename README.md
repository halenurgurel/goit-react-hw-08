# 📞 Modern Phonebook - Full-Stack Auth & Async Redux Management

A professional, secure, and high-performance contact management application built with **React** and **Redux Toolkit**. This version features a complete **Authentication System**, persistent storage via **REST API**, and a synchronized UI/UX with real-time notifications.

## 🚀 Key Features

- **🔐 Secure Authentication:** Full user registration, login, and session persistence (Refresh User) using **JWT-based Auth.**

- **🛡️ Smart Routing:** Protected access with `PrivateRoute` (for contacts) and `RestrictedRoute` (to prevent logged-in users from seeing Login/Register).

- **🔄 Asynchronous Data Flow:** Managed with `createAsyncThunk` to handle complex API states (Pending/Fulfilled/Rejected).

- **🔍 Optimized Filtering:** Memoized search logic using `createSelector` to prevent unnecessary re-renders.

- **🔔 Real-time Feedback:** Integrated **React Hot Toast** for instant success/error notifications on every user action.

- **⏳ Seamless UX:** Global **CSS Loaders** and `Suspense` for smooth page transitions and background data fetching.

- **💅 Scoped Styling:** Fully modular design using **CSS Modules** for a clean, conflict-free UI.

## 🛠️ Technologies Used

- **React 18:** (Hooks, Lazy Loading, Suspense, useId) ⚛️

- **Redux Toolkit:** (Slices, Store, Async Thunks, Persist) 🧠

- **React Router 6:** (Private/Restricted Routes) 🛣️

- **Formik & Yup:** (Robust form management and schema validation) 📝

- **Axios:** (Global instance for centralized API requests) 📡

- **React Hot Toast:** (Interactive UI notifications) 🔥

- **CSS Modules:** (Modern component-level styling) 💅

## 🌟 Technical Highlights

### 🏗️ Advanced Auth Architecture

The application uses a persistent authentication slice that handles token storage and automatic user data recovery on page refresh, ensuring a seamless "Stay Logged In" experience.

### ⚡ Optimized Performance

By utilizing `lazy()` for route-based code splitting and `createSelector` for memoized filtering, the application maintains a lightning-fast initial load and smooth interaction even with large contact lists.

### 📝 Production-Ready Forms

Forms are managed with **Formik**, providing real-time validation via **Yup**. The `isSubmitting` state is used to prevent duplicate API calls, reflecting a production-level attention to detail.

## 🚀 Getting Started

1. Clone the repository.

2. Install dependencies: `npm install`

3. Start the development server: `npm run dev`

## Author

**Halenur Gurel** - _React & Redux Development Project 🚀_

_🎯 "Focused on building scalable React applications with secure authentication, side-effect management, and high-end user feedback loops."_
