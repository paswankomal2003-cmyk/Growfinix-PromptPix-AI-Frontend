import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Generator from "./components/Generator";
import Gallery from "./components/Gallery";
import History from "./components/History";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <Generator />
      <Gallery />
      <History />
      <Footer />
    </div>
  );
}

export default App;