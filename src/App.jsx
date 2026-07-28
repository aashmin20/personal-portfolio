import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import Home from './pages/Home'
import { useTheme } from './hooks/useTheme'
import './App.css'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="app">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="app__content">
        <Home />
        <Footer />
      </main>
      <ScrollToTop />
    </div>
  )
}
