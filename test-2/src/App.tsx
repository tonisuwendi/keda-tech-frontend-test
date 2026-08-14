import { Toaster } from "sonner";
import { About, Contact, Footer, Hero, Navbar, Pricing } from "./components";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Pricing />
      <Contact />
      <Footer />
      <Toaster richColors position="top-right" />
    </>
  );
}

export default App;
