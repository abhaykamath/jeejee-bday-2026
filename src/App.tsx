import { Hero } from "./components/Hero";
import { PhotoGallery } from "./components/PhotoGallery";
import { MilestoneSection } from "./components/MilestoneSection";
import { ClosingMessage } from "./components/ClosingMessage";
import { Signature } from "./components/Signature";

function App() {
  return (
    <div className="min-h-screen bg-(--color-cream) text-(--color-ink) antialiased">
      <Hero />
      <PhotoGallery />
      <MilestoneSection />
      <ClosingMessage />
      <Signature />
    </div>
  );
}

export default App;
