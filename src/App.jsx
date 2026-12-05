import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Placeholder from './pages/Placeholder'
import Attractions from './pages/Attractions'
import Dashboard from './pages/Dashboard'
import AttractionDetail from './pages/AttractionDetail'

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
  'login',
]

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="attractions" element={<Attractions />} />
          <Route path="attractions/:slug" element={<AttractionDetail />} />
          {paths.map((p) => (
            <Route key={p} path={p} element={<Placeholder />} />
          ))}
          <Route path="*" element={<Placeholder />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App