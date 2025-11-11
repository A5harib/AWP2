import Header from "./comps/Header";
import Contact from "./section/Contact";
import Footer from "./section/Footer";
import Gallery from "./section/Gallery";
import Hero from "./section/Hero";

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col items-center">
        <Hero />
        <Gallery />
        <Contact/>
      </main>
      <Footer/>
    </div>
  );
}

export default App;
