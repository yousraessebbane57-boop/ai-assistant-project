import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import ClientReply from './pages/ClientReply'
import EmailGenerator from './pages/EmailGenerator'
import History from './pages/History'
import Homepage from './pages/Homepage'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Register from './pages/Register'
import Summarizer from './pages/Summarizer'
import Tasks from './pages/Tasks'
import Upgrade from './pages/Upgrade'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-slate-950 text-white">
          <Navigation />
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/email-generator" element={<EmailGenerator />} />
            <Route path="/client-reply" element={<ClientReply />} />
            <Route path="/summarizer" element={<Summarizer />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route path="/history" element={<History />} />
            <Route path="/upgrade" element={<Upgrade />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
