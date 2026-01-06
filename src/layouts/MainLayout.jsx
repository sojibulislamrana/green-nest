import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout() {
  return (
    <div
      data-theme="emerald"
      className="min-h-screen flex flex-col bg-base-200"
    >
      <header className="sticky top-0 z-50 bg-base-100/80 backdrop-blur">
        <Navbar />
      </header>

      {/* main content */}
      <main className="flex-1 container mx-auto px-4 py-6 w-full">
        <Outlet />
      </main>

      {/* footer always at bottom */}
      <footer className="mt-auto sticky bottom-0 z-50">
        <Footer />
      </footer>
    </div>
  );
}
