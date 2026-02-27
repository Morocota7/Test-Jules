import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-exito-primary">Exito</h1>
        </div>
      </header>

      <section className="bg-gradient-to-br from-exito-light to-white py-20 text-center">
        <h2 className="text-5xl font-bold mb-6 text-exito-dark">
          Chatbot humanizado para tus redes sociales
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Gestiona mensajes en Instagram, Facebook y WhatsApp con un asistente impulsado por IA que responde con un toque humano.
        </p>
        <Button asChild size="lg" className="bg-exito-primary">
          <Link to="/dashboard">Comenzar ahora</Link>
        </Button>
      </section>
    </div>
  );
};
export default Index;
