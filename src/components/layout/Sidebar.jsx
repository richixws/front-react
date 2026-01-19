const Sidebar = ({ activeMenu, onMenuChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'pi-th-large' },
    { id: 'tarifas', label: 'Tarifas', icon: 'pi-credit-card' },
    { id: 'periodos', label: 'Periodos', icon: 'pi-calendar' },
    { id: 'liquidacion', label: 'Liquidación Diaria', icon: 'pi-replay' },
    { id: 'cobro', label: 'Cobro Comisiones', icon: 'pi-file' },
    { id: 'entidades', label: 'Entidades', icon: 'pi-building' },
  ];

  return (
    <aside className="w-60 bg-gray-900 text-white flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
            <i className="pi pi-sync text-white text-xl"></i>
          </div>
          <div>
            <h1 className="font-bold text-sm">UPI-LBTR</h1>
            <p className="text-xs text-gray-400">Integración</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onMenuChange(item.id)}
            className={`w-full px-4 py-3 flex items-center gap-3 transition-colors ${
              activeMenu === item.id
                ? 'bg-gray-800 text-white border-l-4 border-blue-500'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <i className={`pi ${item.icon}`}></i>
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button className="w-full px-4 py-3 flex items-center gap-3 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors rounded">
          <i className="pi pi-cog"></i>
          <span className="text-sm">Configuración</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;