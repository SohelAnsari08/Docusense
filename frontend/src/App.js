import LandingPage from './pages/LandingPage';
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* Add /login, /register, and /workspace routes here */}
      </Routes>
    </div>
  );
}

export default App;
