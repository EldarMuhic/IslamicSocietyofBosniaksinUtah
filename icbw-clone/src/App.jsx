import { Routes, Route, Link } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Events from './Events'
import Contact from './Contact'

export default function App() {
  return (
    <div className="font-sans text-gray-800">
      {/* NAVBAR */}
      <header className="flex justify-between items-center px-8 py-6 bg-brandGreen text-white shadow-md">
        <div className="text-2xl font-bold">ICBW</div>
        <nav className="space-x-6">
          <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link to="/about" className="hover:text-orange-300 transition">About</Link>
          <Link to="/events" className="hover:text-pink-300 transition">Events</Link>
          <Link to="/contact" className="hover:text-blue-300 transition">Contact</Link>
        </nav>
      </header>

      {/* PAGE CONTENT */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* FOOTER */}
      <footer className="py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} ICBW. All rights reserved.
      </footer>
    </div>
  )
}
