import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ExplorePage from './pages/ExplorePage'
import PlaceDetailPage from './pages/PlaceDetailPage'
import HotelsPage from './pages/HotelsPage'
import ShuttlePage from './pages/ShuttlePage'
import TripPage from './pages/TripPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route path="places/:id" element={<PlaceDetailPage />} />
        <Route path="hotels" element={<HotelsPage />} />
        <Route path="shuttle" element={<ShuttlePage />} />
        <Route path="trip" element={<TripPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
