import { Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from './components/Footer';
import { FloatingCTA } from './components/FloatingCTA';
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { SparePartsPage } from "./pages/SparePartsPage";
import { AdminPage } from "./pages/AdminPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { AdminRoute } from "./components/AdminRoute";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/spare-parts" element={<SparePartsPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminPage />
              </AdminRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;