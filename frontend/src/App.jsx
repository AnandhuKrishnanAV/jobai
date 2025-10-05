
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AutoApply from "./pages/AutoApply";

function App() {
  return (
    <Router>
      <nav className="p-4 bg-gray-800 text-white flex gap-4 justify-center">
        <Link to="/">Home</Link>
        <Link to="/autoapply">Auto Apply</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="p-10 text-center">
              <h1 className="text-4xl font-bold text-blue-600">
                Home Page
              </h1>
              <p className="text-gray-600 mt-4">
                Welcome to your Vite + React + Tailwind App!
              </p>
            </div>
          }
        />
        <Route path="/autoapply" element={<AutoApply />} />
      </Routes>
    </Router>
  );
}

export default App;