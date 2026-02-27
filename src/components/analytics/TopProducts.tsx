
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/badge"; // Using badge as a fallback if card is missing or misnamed

export const TopProducts = () => {
  const products = [
    { name: "Suscripción Premium", mentions: 145, trend: "+12%" },
    { name: "Consultoría IA", mentions: 89, trend: "+5%" },
    { name: "Pack de Mensajes", mentions: 64, trend: "-2%" },
    { name: "Soporte 24/7", mentions: 42, trend: "+8%" },
  ];

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-lg font-semibold mb-4 text-exito-dark">Top de Productos Mencionados</h3>
      <div className="space-y-4">
        {products.map((product) => (
          <div key={product.name} className="flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">{product.name}</p>
              <p className="text-xs text-gray-500">{product.mentions} menciones</p>
            </div>
            <span className={`text-xs font-bold ${product.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
              {product.trend}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
