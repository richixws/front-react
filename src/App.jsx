import { useState } from 'react';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Tarifas from './pages/Tarifas';
import Periodos from './pages/Periodos';
import './App.css';
import Entidades from './pages/Entidades';
import LiquidacionDiaria from './pages/LiquidacionDiaria';
import CobroComisiones from './pages/CobroComisiones';

function App() {
  const [activeMenu, setActiveMenu] = useState('tarifas');

  const getPageConfig = () => {
    switch (activeMenu) {
      case 'dashboard':
        return {
          title: 'Dashboard',
          subtitle: 'Panel de control UPI-LBTR',
          component: <Dashboard />
        };
      case 'tarifas':
        return {  
          title: 'Tarifas',
          subtitle: 'Gestión de tarifas del sistema',
          component: <Tarifas />
        };

       case 'periodos':
        return {
          title: 'Periodos',
          subtitle: 'Gestión de periodos de facturación',
          component: <Periodos />
        };

         case 'entidades':
        return {
          title: 'Entidades',
          subtitle: 'Instituciones participantes del sistema',
          component: <Entidades />
        };

        case 'cobro':
        return {
          title: 'Cobro de Comisiones',
          subtitle: 'Proceso de cobro de tarifas e integración con Sisventas',
          component: <CobroComisiones />
        };

         case 'liquidacion':
        return {
          title: 'Liquidación Diaria',
          subtitle: 'Registro de liquidaciones del sistema',
          component: <LiquidacionDiaria />
        };
          
      default:
        return {
          title: 'Dashboard',
          subtitle: 'Panel de control UPI-LBTR',
          component: <Dashboard />
        };
    }
  };

  const pageConfig = getPageConfig();

  return (
    <MainLayout
      activeMenu={activeMenu}
      onMenuChange={setActiveMenu}
      title={pageConfig.title}
      subtitle={pageConfig.subtitle}
    >
      {pageConfig.component}
    </MainLayout>
  );
}

export default App;