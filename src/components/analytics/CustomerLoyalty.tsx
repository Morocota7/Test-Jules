
export const CustomerLoyalty = () => {
  const vips = [
    { name: "Juan Pérez", points: 1250, orders: 12, level: "Oro" },
    { name: "María García", points: 840, orders: 8, level: "Plata" },
    { name: "Carlos López", points: 620, orders: 5, level: "Bronce" },
    { name: "Elena Sanz", points: 410, orders: 4, level: "Socio" },
  ];

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-lg font-semibold mb-4 text-exito-dark">Club VIP y Fidelización</h3>
      <div className="space-y-4">
        {vips.map((vip) => (
          <div key={vip.name} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
            <div>
              <p className="font-medium text-sm">{vip.name}</p>
              <p className="text-xs text-gray-500">{vip.orders} compras · {vip.points} puntos</p>
            </div>
            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
              vip.level === 'Oro' ? 'bg-yellow-100 text-yellow-700' :
              vip.level === 'Plata' ? 'bg-gray-100 text-gray-700' :
              vip.level === 'Bronce' ? 'bg-orange-100 text-orange-700' :
              'bg-blue-100 text-blue-700'
            }`}>
              {vip.level}
            </span>
          </div>
        ))}
        <button className="w-full mt-4 text-xs font-medium text-exito-primary hover:underline">
          Invitar clientes al Club VIP
        </button>
      </div>
    </div>
  );
};
