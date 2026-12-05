import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Placeholder from './pages/Placeholder'

const paths = [
  'attractions',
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
          <Route index element={<Placeholder />} />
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