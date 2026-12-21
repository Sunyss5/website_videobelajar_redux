import "../assets/styles/main.css";
import Course from "../components/Course";
import Cta from "../components/Cta";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";

// Karena data kelas kini dikelola secara global oleh Redux Store,
// Home.jsx tidak perlu lagi mengambil state dan mengoper 8 props (prop drilling) ke Course.jsx.
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="main-container">
        <Hero />
        <Course />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
