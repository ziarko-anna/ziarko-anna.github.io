import { HashRouter, Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/Home/HomePage'
import { ProjectPage } from './pages/ProjectPage'
import { Footer } from './shared/Footer.tsx'
import { Navbar } from './shared/Navbar.tsx'

export function App() {
  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:slug" element={<ProjectPage />} />
      </Routes>
      <Footer />
    </HashRouter>
  )
}

export default App
