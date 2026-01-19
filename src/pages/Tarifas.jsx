import { useState } from 'react';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { confirmDialog } from 'primereact/confirmdialog';
import { ConfirmDialog } from 'primereact/confirmdialog';
import { Toast } from 'primereact/toast';
import { useRef } from 'react';
import TarifaTable from '../components/tarifas/TarifaTable';
import TarifaDialog from '../components/tarifas/TarifaDialog';

const Tarifas = () => {
  const toast = useRef(null);
  const [tarifas, setTarifas] = useState([
    { id: 1, codigo: '01', nombre: 'TARIFA MENSUAL FIJA', monto: 500.00, estado: 'Activo' },
    { id: 2, codigo: '02', nombre: 'TARIFA TRANSACCIÓN', monto: 0.09, estado: 'Activo' }
  ]);

  const [dialogVisible, setDialogVisible] = useState(false);
  const [selectedTarifa, setSelectedTarifa] = useState(null);

  const handleNew = () => {
    setSelectedTarifa(null);
    setDialogVisible(true);
  };

  const handleEdit = (tarifa) => {
    setSelectedTarifa(tarifa);
    setDialogVisible(true);
  };

  const handleDelete = (tarifa) => {
    confirmDialog({
      message: `¿Está seguro de eliminar la tarifa "${tarifa.nombre}"?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        setTarifas(tarifas.filter(t => t.id !== tarifa.id));
        toast.current.show({
          severity: 'success',
          summary: 'Eliminado',
          detail: 'Tarifa eliminada correctamente',
          life: 3000
        });
      }
    });
  };

  const handleSave = (formData) => {
    if (selectedTarifa) {
      setTarifas(tarifas.map(t => t.id === selectedTarifa.id ? { ...formData, id: selectedTarifa.id } : t));
      toast.current.show({
        severity: 'success',
        summary: 'Actualizado',
        detail: 'Tarifa actualizada correctamente',
        life: 3000
      });
    } else {
      setTarifas([...tarifas, { ...formData, id: Date.now() }]);
      toast.current.show({
        severity: 'success',
        summary: 'Creado',
        detail: 'Tarifa creada correctamente',
        life: 3000
      });
    }
    setDialogVisible(false);
  };

  return (
    <>
      <Toast ref={toast} />
      <ConfirmDialog />
      
      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Listado de Tarifas</h2>
          <Button
            label="Nueva Tarifa"
            icon="pi pi-plus"
            className="p-button-primary"
            onClick={handleNew}
          />
        </div>

        <TarifaTable
          tarifas={tarifas}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Card>

      <TarifaDialog
        visible={dialogVisible}
        tarifa={selectedTarifa}
        onHide={() => setDialogVisible(false)}
        onSave={handleSave}
      />
    </>
  );
};

export default Tarifas;