import { createBrowserRouter } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import AuthLayout from './layouts/AuthLayout'
import DashboardLayout from './layouts/DashboardLayout'

import HomePage from './pages/HomePage'
import BrowsePage from './pages/BrowsePage'
import ToolDetailPage from './pages/ToolDetailPage'
import WorkersPage from './pages/WorkersPage'
import WorkerProfilePage from './pages/WorkerProfilePage'
import PostListingPage from './pages/PostListingPage'
import MessagesPage from './pages/MessagesPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import NotFoundPage from './pages/NotFoundPage'

// Dashboard sub-pages
import DashOverview from './pages/dashboard/DashOverview'
import DashListings from './pages/dashboard/DashListings'
import DashBookings from './pages/dashboard/DashBookings'
import DashEarnings from './pages/dashboard/DashEarnings'
import DashProfile from './pages/dashboard/DashProfile'

import ProtectedRoute from './components/ProtectedRoute'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'browse', element: <BrowsePage /> },
      { path: 'tools/:toolId', element: <ToolDetailPage /> },
      { path: 'workers', element: <WorkersPage /> },
      { path: 'workers/:workerId', element: <WorkerProfilePage /> },
      {
        path: 'post-listing',
        element: (
          <ProtectedRoute>
            <PostListingPage />
          </ProtectedRoute>
        )
      },
      {
        path: 'messages',
        element: (
          <ProtectedRoute>
            <MessagesPage />
          </ProtectedRoute>
        )
      },
      {
        path: 'messages/:conversationId',
        element: (
          <ProtectedRoute>
            <MessagesPage />
          </ProtectedRoute>
        )
      },
      {
        path: 'dashboard',
        element: (
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <DashOverview /> },
          { path: 'listings', element: <DashListings /> },
          { path: 'bookings', element: <DashBookings /> },
          { path: 'earnings', element: <DashEarnings /> },
          { path: 'profile', element: <DashProfile /> },
        ]
      },
    ]
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
    ]
  },
  { path: '*', element: <NotFoundPage /> }
])
