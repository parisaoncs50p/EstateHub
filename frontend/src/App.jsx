

import AIAssistant from "./components/ai/AIAssistant";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import DashboardHome from "./pages/DashboardHome";
import Profile from "./pages/Profile";
import MyProperties from "./pages/MyProperties";
import Contact from "./pages/Contact";
import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import VerifyCode from "./pages/VerifyCode";
import ResetPassword from "./pages/ResetPassword";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";
import Favorites from "./pages/Favorites";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddProperty from "./pages/AddProperty";
import NotFound from "./pages/NotFound";

function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    const reveal = (root = document) => {
      if (root.matches?.('[data-reveal="true"]')) observer.observe(root);
      root.querySelectorAll?.('[data-reveal="true"]').forEach(element => observer.observe(element));
    };
    reveal();
    const mutations = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === 1) reveal(node);
    })));
    mutations.observe(document.body, { childList: true, subtree: true });
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        document.querySelectorAll('[data-parallax="true"]').forEach(element => {
          const rect = element.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const offset = Math.max(-55, Math.min(55, (window.innerHeight - rect.top) * 0.055));
            element.style.setProperty('--parallax-y', `${offset}px`);
            element.style.backgroundPositionY = `calc(50% + ${offset}px)`;
          }
        });
        document.querySelectorAll('[data-3d-card="true"]').forEach(element => {
          const rect = element.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            const depth = Math.max(-10, Math.min(10, (progress - 0.5) * 18));
            element.style.setProperty('--scroll-depth', `${depth}px`);
            element.style.setProperty('--scroll-tilt', `${Math.max(-1.5, Math.min(1.5, depth * -0.12))}deg`);
          }
        });
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { observer.disconnect(); mutations.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/properties"
          element={<Properties />}
        />

        <Route
          path="/properties/:id"
          element={<PropertyDetails />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />
        <Route
          path="/verify"
          element={<VerifyCode />}
        />
        <Route path="/reset-password" element={<ResetPassword />} />


        <Route path="/contact" element={<Contact />} />

        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />

          <Route path="profile" element={<Profile />} />

          <Route path="properties" element={<MyProperties />} />

          <Route path="add-property" element={<AddProperty />} />

          <Route path="edit-property/:id" element={<AddProperty />} />
        </Route>


        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
      
      <Footer />
      <AIAssistant />
    </>
  );
}

export default App;