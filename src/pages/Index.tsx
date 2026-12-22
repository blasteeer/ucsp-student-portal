import { useState } from "react";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { MainContent } from "@/components/MainContent";
import { NotasRegistradas } from "@/components/NotasRegistradas";
import { HistoricoNotas } from "@/components/HistoricoNotas";
import { Footer } from "@/components/Footer";
import notasPdf from "@/assets/Ntr2026.pdf.asset.json";
import subnotasPdf from "@/assets/Ntr2026_sub.pdf.asset.json";

const Index = () => {
  const [currentView, setCurrentView] = useState("inicio");

  const renderView = () => {
    if (currentView === "notas") return <NotasRegistradas pdfUrl={notasPdf.url} />;
    if (currentView === "subnotas") {
      return (
        <NotasRegistradas
          pdfUrl={subnotasPdf.url}
          sectionTitle="Notas registradas (Subnotas)"
        />
      );
    }
    if (currentView === "historico") return <HistoricoNotas />;
    return <MainContent />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar onNavigate={setCurrentView} />
        {renderView()}
      </div>
      <Footer />
    </div>
  );
};

export default Index;
