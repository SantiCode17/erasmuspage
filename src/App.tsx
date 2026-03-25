import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

// Layout
import Layout from './components/layout/Layout';

// Pages
import Home from './pages/Home';
import StudentGuide from './pages/StudentGuide';
import Experiences from './pages/Experiences';
import Destinations from './pages/Destinations';
import DigitalPassport from './pages/DigitalPassport';
import Tools from './pages/Tools';
import TeacherCorner from './pages/TeacherCorner';
import Blog from './pages/Blog';
import ParentsZone from './pages/ParentsZone';
import Resources from './pages/Resources';
import Application from './pages/Application';
import JobShadowing from './pages/JobShadowing';
import ProjectKA122 from './pages/ProjectKA122';
import ProjectKA121 from './pages/ProjectKA121';
import NotFound from './pages/NotFound';

// Store
import { useThemeStore } from './store/themeStore';

function App() {
  const { isDark, initTheme } = useThemeStore();

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="guia-estudiante" element={<StudentGuide />} />
          <Route path="experiencias" element={<Experiences />} />
          <Route path="destinos" element={<Destinations />} />
          <Route path="mi-pasaporte" element={<DigitalPassport />} />
          <Route path="herramientas" element={<Tools />} />
          <Route path="profesores" element={<TeacherCorner />} />
          <Route path="job-shadowing" element={<JobShadowing />} />
          <Route path="blog" element={<Blog />} />
          <Route path="zona-padres" element={<ParentsZone />} />
          <Route path="recursos" element={<Resources />} />
          <Route path="solicitud" element={<Application />} />
          <Route path="proyecto-ka122" element={<ProjectKA122 />} />
          <Route path="proyecto-ka121" element={<ProjectKA121 />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;
