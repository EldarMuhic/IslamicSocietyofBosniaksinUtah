import icbwLogo from './assets/icbw-logo.png';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function DZEMAT() {
  return <div className="p-8">Ovo je stranica Džemat.</div>;
}

function AKTIVNOSTI() {
  return <div className="p-8">Ovo je stranica Aktivnosti.</div>;
}

function VIJESTI() {
  return <div className="p-8">Ovo je stranica Vijesti.</div>;
}

function KONTAKT() {
  return <div className="p-8">Ovo je stranica Kontakt.</div>;
}

// Home page with thinner alternating ribbons
// Home page with alternating ribbons + ornaments
// Home page with alternating ribbons + repeating background
function HOME() {
  return (
    <div>
      {/* Thin green ribbon */}
      <div className="h-[500px] bg-green-600"></div>

      {/* White section with repeating pattern */}
      <div
        className="h-32 flex items-center justify-center relative"
        style={{
          backgroundImage: "url('/src/assets/asset-ornamen1.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "240px", // controls how dense the pattern is
          opacity: 0.2, // faint visibility
        }}
      >
        <h1 className="text-2xl font-bold text-green-600 relative z-10">
          Dobrodošli u ICBW
        </h1>
      </div>

      {/* Green section */}
      <div className="h-32 bg-green-600 flex items-center justify-center">
        <p className="text-white text-lg">Izgradimo zajednicu zajedno.</p>
      </div>

      {/* Another white section */}
      <div className="h-32 bg-white flex items-center justify-center">
        <p className="text-gray-700 text-lg">Ovdje ide dodatni sadržaj.</p>
      </div>
    </div>
  );
}


export default function App() {
  return (
    <Router>
      {/* HEADER */}
      <header className="flex items-center justify-between p-4 bg-gray-50 shadow-lg">
        {/* Logo */}
        <div className="flex-shrink-0">
          <img src={icbwLogo} alt="ICBW Logo" className="h-12 w-auto" />
        </div>

        {/* Centered nav */}
        <nav className="flex-1 flex justify-center space-x-4">
          <Link
            to="/"
            className="px-4 py-2 border-2 border-green-600 text-green-600 bg-white rounded-lg hover:bg-green-600 hover:text-white transition"
          >
            HOME
          </Link>
          <Link
            to="/dzemat"
            className="px-4 py-2 border-2 border-green-600 text-green-600 bg-white rounded-lg hover:bg-green-600 hover:text-white transition"
          >
            DZEMAT
          </Link>
          <Link
            to="/aktivnosti"
            className="px-4 py-2 border-2 border-green-600 text-green-600 bg-white rounded-lg hover:bg-green-600 hover:text-white transition"
          >
            AKTIVNOSTI
          </Link>
          <Link
            to="/vijesti"
            className="px-4 py-2 border-2 border-green-600 text-green-600 bg-white rounded-lg hover:bg-green-600 hover:text-white transition"
          >
            VIJESTI
          </Link>
          <Link
            to="/kontakt"
            className="px-4 py-2 border-2 border-green-600 text-green-600 bg-white rounded-lg hover:bg-green-600 hover:text-white transition"
          >
            KONTAKT
          </Link>
        </nav>
      </header>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<HOME />} />
        <Route path="/dzemat" element={<DZEMAT />} />
        <Route path="/aktivnosti" element={<AKTIVNOSTI />} />
        <Route path="/vijesti" element={<VIJESTI />} />
        <Route path="/kontakt" element={<KONTAKT />} />
      </Routes>
    </Router>
  );
}
