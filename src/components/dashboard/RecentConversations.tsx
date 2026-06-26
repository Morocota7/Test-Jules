
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa"

const RECENT_CONVERSATIONS = [
  { initials: "MG", name: "María García", icon: <FaInstagram className="text-[#E1306C] text-xs" />, message: "¿Tienen disponibilidad?", time: "12m" },
  { initials: "JL", name: "Juan López", icon: <FaFacebook className="text-[#1877F2] text-xs" />, message: "Gracias por la ayuda", time: "1h" },
  { initials: "AP", name: "Ana Pérez", icon: <FaWhatsapp className="text-[#25D366] text-xs" />, message: "Necesito cambiar mi pedido", time: "3h" },
  { initials: "CR", name: "Carlos Rodríguez", icon: <FaInstagram className="text-[#E1306C] text-xs" />, message: "¿Cuándo llega mi envío?", time: "5h" },
  { initials: "LS", name: "Laura Sánchez", icon: <FaFacebook className="text-[#1877F2] text-xs" />, message: "Quiero hacer una consulta", time: "8h" },
];

const RecentConversations = () => {
  return (
    <Card className="bg-white">
      <CardHeader className="pb-0">
        <CardTitle className="text-base font-medium">Conversaciones recientes</CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="space-y-3">
          {RECENT_CONVERSATIONS.map((conv, index) => (
            <div key={index} className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0 last:pb-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs">
                  {conv.initials}
                </div>
                <div>
                  <div className="font-medium text-sm flex items-center gap-1.5">
                    {conv.name}
                    {conv.icon}
                  </div>
                  <div className="text-xs text-gray-500">
                    {conv.message}
                  </div>
                </div>
              </div>
              <div className="text-xs text-gray-500">
                {conv.time}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default RecentConversations
