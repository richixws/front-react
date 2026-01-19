import { useState, useRef } from 'react';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { confirmDialog } from 'primereact/confirmdialog';
import { ConfirmDialog } from 'primereact/confirmdialog';
import { Toast } from 'primereact/toast';
import LiquidacionTable from '../components/liquidacion/LiquidacionTable';
import LiquidacionDialog from '../components/liquidacion/LiquidacionDialog';

const LiquidacionDiaria = () => {
  const toast = useRef(null);
  const [liquidaciones, setLiquidaciones] = useState([
    { id: 1, fecha: '2025-12-02', institucion: '0002', tipo: 'TX', monto: 30000.00, numTx: 30 },
    { id: 2, fecha: '2025-12-02', institucion: '0002', tipo: 'SWITCH FEE', monto: 300.00, numTx: 30 },
    { id: 3, fecha: '2025-12-01', institucion: '0002', tipo: 'TX', monto: 50000.00, numTx: 50 },
    { id: 4, fecha: '2025-12-01', institucion: '0002', tipo: 'SWITCH FEE', monto: 500.00, numTx: 50 },
    { id: 5, fecha: '2025-12-01', institucion: '0003', tipo: 'TX', monto: 25000.00, numTx: 25 },
    { id: 6, fecha: '2025-12-01', institucion: '0003', tipo: 'SWITCH FEE', monto: 250.00, numTx: 25 }
  ]);

  const [dialogVisible, setDialogVisible] = useState(false);

  const handleNew = () => {
    setDialogVisible(true);
  };

  const handleDelete = (liquidacion) => {
    confirmDialog({
      message: `¿Está seguro de eliminar esta liquidación de ${liquidacion.institucion}?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        setLiquidaciones(liquidaciones.filter(l => l.id !== liquidacion.id));
        toast.current.show({
          severity: 'success',
          summary: 'Eliminado',
          detail: 'Liquidación eliminada correctamente',
          life: 3000
        });
      }
    });
  };

  const handleSave = (formData) => {
    const newLiquidacion = {
      ...formData,
      id: Date.now(),
      fecha: formData.fecha.toISOString().split('T')[0]
    };
    
    setLiquidaciones([newLiquidacion, ...liquidaciones]);
    toast.current.show({
      severity: 'success',
      summary: 'Creado',
      detail: 'Liquidación registrada correctamente',
      life: 3000
    });
    setDialogVisible(false);
  };

  return (
    <>
      <Toast ref={toast} />
      <ConfirmDialog />
      
      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Historial de Liquidaciones</h2>
          <Button
            label="Nueva Liquidación"
            icon="pi pi-plus"
            className="p-button-primary"
            onClick={handleNew}
          />
        </div>

        <LiquidacionTable
          liquidaciones={liquidaciones}
          onDelete={handleDelete}
        />
      </Card>

      <LiquidacionDialog
        visible={dialogVisible}
        onHide={() => setDialogVisible(false)}
        onSave={handleSave}
      />
    </>
  );
};

export default LiquidacionDiaria;