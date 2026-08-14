import { Toaster } from "sonner";
import { About, Contact, Footer, Hero, Navbar, Pricing } from "./components";
import { useState } from "react";
import { LoginModal } from "./components/LoginModal";

function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <>
      <Navbar onLoginClick={() => setIsLoginModalOpen(true)} />
      <Hero />
      <About />
      <Pricing />
      <Contact />
      <Footer />
      <Toaster richColors position="top-right" />
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  );
}

export default App;
