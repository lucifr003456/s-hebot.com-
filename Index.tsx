import Hero from "@/components/Hero";
import TipsSection from "@/components/TipsSection";
import TextAnalyzer from "@/components/TextAnalyzer";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <TipsSection />
      <TextAnalyzer />
      <Footer />
    </main>
  );
};

export default Index;
