import { useState, useRef } from 'react';
import { Card } from 'primereact/card';
import { Toast } from 'primereact/toast';
import PeriodoSelector from '../components/cobro/PeriodoSelector';
import FlujoProcesamiento from '../components/cobro/FlujoProcesamiento';
import DetalleCobrosTable from '../components/cobro/DetalleCobrosTable';
import PeriodoCerradoMessage from '../components/cobro/PeriodoCerradoMessage';

const CobroComisiones = () => {
  const toast = useRef(null);
  
  const [periodos] = useState([
    { periodo: '2026-01', estado: 'PROCESO', fechaCobro: null },
    { periodo: '2025-12', estado: 'PROCESO', fechaCobro: null },
    { periodo: '2025-11', estado: 'CERRADO', fechaCobro: '2025-12-02' },
    { periodo: '2025-10', estado: 'CERRADO', fechaCobro: '2025-11-02' }
  ]);

  const [selectedPeriodo, setSelectedPeriodo] = useState(null);
  const [cobros, setCobros] = useState([]);
  
  const [workflow, setWorkflow] = useState({
    paso1: { activo: false, completado: false },
    paso2: { activo: false, completado: false },
    paso3: { activo: false, completado: false }
  });

  // Datos simulados de liquidaciones
  const liquidacionesData = {
    '2025-12': [
      { entidad: '0002', nombre: 'BANCO NACIONAL', numTx: 80, costoVariable: 800 },
      { entidad: '0003', nombre: 'BANCO COMERCIAL', numTx: 25, costoVariable: 250 }
    ],
    '2026-01': [
      { entidad: '0002', nombre: 'BANCO NACIONAL', numTx: 100, costoVariable: 1000 },
      { entidad: '0003', nombre: 'BANCO COMERCIAL', numTx: 30, costoVariable: 300 }
    ]
  };

  const handlePeriodoChange = (periodo) => {
    setSelectedPeriodo(periodo);
    setCobros([]);
    
    if (periodo.estado === 'PROCESO') {
      setWorkflow({
        paso1: { activo: true, completado: false },
        paso2: { activo: false, completado: false },
        paso3: { activo: false, completado: false }
      });
    } else {
      // Si está cerrado, cargar datos completados
      const datosGuardados = liquidacionesData[periodo.periodo] || [];
      const cobrosCalculados = datosGuardados.map(liq => ({
        codEntidad: liq.entidad,
        nombreEntidad: liq.nombre,
        numTx: liq.numTx,
        costoFijo: 500,
        costoVariable: liq.costoVariable,
        totalComision: 500 + liq.costoVariable,
        nroRefLBTR: `LBT${Math.floor(Math.random() * 100000)}`,
        estadoLBTR: 'LIQUIDADO'
      }));
      setCobros(cobrosCalculados);
      setWorkflow({
        paso1: { activo: false, completado: true },
        paso2: { activo: false, completado: true },
        paso3: { activo: false, completado: true }
      });
    }
  };

  const handleCalcular = () => {
    // Simular cálculo de comisiones
    const liquidaciones = liquidacionesData[selectedPeriodo.periodo] || [];
    
    const cobrosCalculados = liquidaciones.map(liq => ({
      codEntidad: liq.entidad,
      nombreEntidad: liq.nombre,
      numTx: liq.numTx,
      costoFijo: 500.00,
      costoVariable: liq.costoVariable,
      totalComision: 500 + liq.costoVariable,
      nroRefLBTR: '-',
      estadoLBTR: '-'
    }));

    setCobros(cobrosCalculados);
    setWorkflow({
      paso1: { activo: false, completado: true },
      paso2: { activo: true, completado: false },
      paso3: { activo: false, completado: false }
    });

    toast.current.show({
      severity: 'success',
      summary: 'Comisiones Calculadas',
      detail: `Se calcularon ${cobrosCalculados.length} comisiones para el periodo ${selectedPeriodo.periodo}`,
      life: 3000
    });
  };

  const handleEnviarLBTR = () => {
    // Simular envío al LBTR
    setTimeout(() => {
      const cobrosActualizados = cobros.map(cobro => ({
        ...cobro,
        nroRefLBTR: `LBT${Math.floor(Math.random() * 100000)}`,
        estadoLBTR: 'LIQUIDADO'
      }));

      setCobros(cobrosActualizados);
      setWorkflow({
        paso1: { activo: false, completado: true },
        paso2: { activo: false, completado: true },
        paso3: { activo: true, completado: false }
      });

      toast.current.show({
        severity: 'success',
        summary: 'Enviado al LBTR',
        detail: 'Las instrucciones de liquidación fueron enviadas correctamente',
        life: 3000
      });
    }, 1500);
  };

  const handleEnviarSisventas = () => {
    // Generar CSV
    const csvContent = generateCSV(cobros);
    downloadCSV(csvContent, `comisiones_${selectedPeriodo.periodo}.csv`);

    setWorkflow({
      paso1: { activo: false, completado: true },
      paso2: { activo: false, completado: true },
      paso3: { activo: false, completado: true }
    });

    toast.current.show({
      severity: 'success',
      summary: 'Proceso Completado',
      detail: 'Archivo CSV generado y periodo cerrado',
      life: 3000
    });
  };

  const generateCSV = (data) => {
    const headers = ['Código Entidad', 'Nombre Entidad', '# TX', 'Costo Fijo', 'Costo Variable', 'Total Comisión'];
    const rows = data.map(item => [
      item.codEntidad,
      item.nombreEntidad,
      item.numTx,
      item.costoFijo.toFixed(2),
      item.costoVariable.toFixed(2),
      item.totalComision.toFixed(2)
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  };

  const downloadCSV = (content, filename) => {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  const totalComisiones = cobros.reduce((sum, cobro) => sum + cobro.totalComision, 0);

  return (
    <>
      <Toast ref={toast} />
      
      {/* Selector de Periodo */}
      <Card className="mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Seleccionar Periodo</h2>
        <p className="text-sm text-gray-600 mb-4">
          Seleccione un periodo para ver o procesar los cobros de comisiones
        </p>
        <PeriodoSelector
          periodos={periodos}
          selectedPeriodo={selectedPeriodo}
          onPeriodoChange={handlePeriodoChange}
        />
      </Card>

      {/* Flujo de Procesamiento */}
      {selectedPeriodo && selectedPeriodo.estado === 'PROCESO' && (
        <Card className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Flujo de Procesamiento</h2>
          <p className="text-sm text-gray-600 mb-6">
            Siga los pasos para completar el proceso de cobro de comisiones
          </p>
          <FlujoProcesamiento
            workflow={workflow}
            onCalcular={handleCalcular}
            onEnviarLBTR={handleEnviarLBTR}
            onEnviarSisventas={handleEnviarSisventas}
          />
        </Card>
      )}

      {/* Mensaje de Periodo Cerrado */}
      {selectedPeriodo && selectedPeriodo.estado === 'CERRADO' && (
        <div className="mb-6">
          <PeriodoCerradoMessage periodo={selectedPeriodo} />
        </div>
      )}

      {/* Detalle de Cobros */}
      {selectedPeriodo && cobros.length > 0 && (
        <Card>
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Detalle de Cobros</h2>
              <p className="text-sm text-gray-600">
                Comisiones calculadas para el periodo {selectedPeriodo.periodo}
              </p>
            </div>
          </div>
          <DetalleCobrosTable cobros={cobros} totalComisiones={totalComisiones} />
        </Card>
      )}
    </>
  );
};

export default CobroComisiones;