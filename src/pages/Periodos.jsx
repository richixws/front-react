import { useState } from 'react';
import { Card } from 'primereact/card';
import PeriodoTable from '../components/periodos/PeriodoTable';
import CobrosDialog from '../components/periodos/CobrosDialog';

const Periodos = () => {
  const [periodos] = useState([
    { id: 1, periodo: '2026-01', fechaCobro: null, estado: 'PROCESO' },
    { id: 2, periodo: '2025-12', fechaCobro: null, estado: 'PROCESO' },
    { id: 3, periodo: '2025-11', fechaCobro: '2025-12-02', estado: 'CERRADO' },
    { id: 4, periodo: '2025-10', fechaCobro: '2025-11-02', estado: 'CERRADO' },
    { id: 5, periodo: '2025-09', fechaCobro: '2025-10-02', estado: 'CERRADO' },
    { id: 6, periodo: '2025-08', fechaCobro: '2025-09-02', estado: 'CERRADO' },
    { id: 7, periodo: '2025-07', fechaCobro: '2025-08-02', estado: 'CERRADO' }
  ]);

  const [cobrosDialogVisible, setCobrosDialogVisible] = useState(false);
  const [selectedPeriodo, setSelectedPeriodo] = useState(null);
  const [cobros] = useState([
    { id: 1, fecha: '2025-12-02', entidad: '0002', tipo: 'TX', monto: 30000.00 },
    { id: 2, fecha: '2025-12-02', entidad: '0002', tipo: 'SWITCH FEE', monto: 300.00 },
    { id: 3, fecha: '2025-12-01', entidad: '0002', tipo: 'TX', monto: 50000.00 },
    { id: 4, fecha: '2025-12-01', entidad: '0002', tipo: 'SWITCH FEE', monto: 500.00 },
    { id: 5, fecha: '2025-12-01', entidad: '0003', tipo: 'TX', monto: 25000.00 }
  ]);

  const handleVerCobros = (periodo) => {
    setSelectedPeriodo(periodo);
    setCobrosDialogVisible(true);
  };

  return (
    <>
      <Card>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Listado de Periodos</h2>
        </div>

        <PeriodoTable
          periodos={periodos}
          onVerCobros={handleVerCobros}
        />
      </Card>

      <CobrosDialog
        visible={cobrosDialogVisible}
        periodo={selectedPeriodo}
        cobros={cobros}
        onHide={() => setCobrosDialogVisible(false)}
      />
    </>
  );
};

export default Periodos;