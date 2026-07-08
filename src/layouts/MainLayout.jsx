import { Outlet } from "react-router-dom";
import Background from "../components/Background";
import MouseGlow from "../components/Background/MouseGlow";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";

const MainLayout = () => {
  return (
    <div className="relative min-h-screen">
      <Background />
      <MouseGlow />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default MainLayout;
