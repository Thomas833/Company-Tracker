import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Applications from './pages/Applications';
import AddApplication from './pages/AddApplication';
import './styles/App.css';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <h2>Job Application Tracker</h2>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/applications">View Applications</Link></li>
          <li><Link to="/add">Add Application</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/add" element={<AddApplication />} />
      </Routes>
    </Router>
  );
}

export default App;