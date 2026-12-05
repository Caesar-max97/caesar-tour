import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Placeholder from './pages/Placeholder'
import Attractions from './pages/Attractions'
import Dashboard from './pages/Dashboard'
import AttractionDetail from './pages/AttractionDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import ProfilePage from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'
import AuthProvider from './contexts/AuthContext'

const paths = [
  'directions',
  'guides',
  'transport',
  'trips',
  'zara',
  'favourites',
  'language',
  'settings',
  'help',
  'about',
]

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="attractions" element={<Attractions />} />
            <Route path="attractions/:slug" element={<AttractionDetail />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route path="reset-password" element={<ResetPassword />} />
            <Route
              path="profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            {paths.map((p) => (
              <Route key={p} path={p} element={<Placeholder />} />
            ))}
            <Route path="*" element={<Placeholder />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App