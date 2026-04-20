import { Route, Routes } from 'react-router-dom';
import './App.css';
import Mainlayout from './pages/Mainlayout';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Notfound from './Pages/Notfound';
import Profile from './Pages/Dashboard/Profile';
import Settings from './Pages/Dashboard/Settings';
import Dashboardlayout from './pages/Dashboard/Dashboardlayout';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Mainlayout />} >
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="Dashboard" element={<Dashboardlayout />}>
          <Route path="Profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
          <Route path="*" element={< Notfound />} />
      </Route>
    </Routes>

  );
}

export default App;
