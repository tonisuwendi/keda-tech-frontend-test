import { Toaster } from "sonner";
import { About, Contact, Hero, Navbar, Pricing } from "./components";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Pricing />
      <Contact />
      <Toaster richColors position="top-right" />
    </>
  );
}

export default App;
