
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Send, Plus } from "lucide-react";

export const BroadcastLists = () => {
  const [contacts] = useState([
    { id: "1", name: "Juan Pérez", platform: "whatsapp" },
    { id: "2", name: "María García", platform: "instagram" },
    { id: "3", name: "Carlos López", platform: "facebook" },
    { id: "4", name: "Elena Sanz", platform: "whatsapp" },
  ]);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [listName, setListName] = useState("");
  const [message, setMessage] = useState("");

  const toggleContact = (id: string) => {
    setSelectedContacts(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h2 className="text-xl font-bold text-exito-dark">Listas de Difusión</h2>
          <p className="text-sm text-gray-500">Envía promociones y descuentos especiales</p>
        </div>
        <Button size="sm" className="bg-exito-primary">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Lista
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input className="pl-10 text-sm" placeholder="Buscar contactos..." />
          </div>
          <div className="border rounded-lg max-h-[300px] overflow-y-auto">
            {contacts.map(contact => (
              <div key={contact.id} className="flex items-center p-3 border-b last:border-0 hover:bg-gray-50 transition-colors">
                <Checkbox
                  id={contact.id}
                  checked={selectedContacts.includes(contact.id)}
                  onCheckedChange={() => toggleContact(contact.id)}
                  className="mr-3"
                />
                <label htmlFor={contact.id} className="flex-1 text-sm font-medium cursor-pointer">
                  {contact.name}
                </label>
                <span className="text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-500 uppercase">
                  {contact.platform}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold">Nombre de la Lista</label>
            <Input
              value={listName}
              onChange={(e) => setListName(e.target.value)}
              placeholder="Ej: Promo Verano 2024"
              className="text-sm"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold">Mensaje Promocional</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full h-32 border rounded-lg p-3 text-sm focus:ring-1 focus:ring-exito-primary outline-none"
              placeholder="Escribe el mensaje aquí..."
            />
          </div>
          <Button
            className="w-full bg-exito-secondary hover:bg-exito-secondary/90"
            disabled={!listName || !message || selectedContacts.length === 0}
          >
            <Send className="w-4 h-4 mr-2" />
            Enviar Difusión ({selectedContacts.length})
          </Button>
        </div>
      </div>
    </div>
  );
};
