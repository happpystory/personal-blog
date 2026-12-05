import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import About from './pages/About/About';
import Projects from './pages/Projects/Projects';
import Thoughts from './pages/Thoughts/Thoughts';
import Contact from './pages/Contact/Contact';
import ThoughtPost from './pages/Thoughts/ThoughtPost';

function App() {
  return (
    <BrowserRouter basename="/personal-blog">
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/about" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/thoughts" element={<Thoughts />} />
          <Route path="/thoughts/:slug" element={<ThoughtPost />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;