import { useState, useRef } from 'react';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { confirmDialog } from 'primereact/confirmdialog';
import { ConfirmDialog } from 'primereact/confirmdialog';
import { Toast } from 'primereact/toast';
import EntidadTable from '../components/entidades/EntidadTable';
import EntidadDialog from '../components/entidades/EntidadDialog';

const Entidades = () => {
  const toast = useRef(null);
  const [entidades, setEntidades] = useState([
    { id: 1, codigo: '0001', nombre: 'BANCO CENTRAL', estado: 'Activo', fechaRegistro: '2026-01-12' },
    { id: 2, codigo: '0002', nombre: 'BANCO NACIONAL', estado: 'Activo', fechaRegistro: '2026-01-12' },
    { id: 3, codigo: '0003', nombre: 'BANCO COMERCIAL', estado: 'Activo', fechaRegistro: '2026-01-12' }
  ]);

  const [dialogVisible, setDialogVisible] = useState(false);
  const [selectedEntidad, setSelectedEntidad] = useState(null);

  const handleNew = () => {
    setSelectedEntidad(null);
    setDialogVisible(true);
  };

  const handleEdit = (entidad) => {
    setSelectedEntidad(entidad);
    setDialogVisible(true);
  };

  const handleDelete = (entidad) => {
    confirmDialog({
      message: `¿Está seguro de eliminar la entidad "${entidad.nombre}"?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        setEntidades(entidades.filter(e => e.id !== entidad.id));
        toast.current.show({
          severity: 'success',
          summary: 'Eliminado',
          detail: 'Entidad eliminada correctamente',
          life: 3000
        });
      }
    });
  };

  const handleSave = (formData) => {
    if (selectedEntidad) {
      setEntidades(entidades.map(e => 
        e.id === selectedEntidad.id 
          ? { ...formData, id: selectedEntidad.id, fechaRegistro: formData.fechaRegistro.toISOString().split('T')[0] }
          : e
      ));
      toast.current.show({
        severity: 'success',
        summary: 'Actualizado',
        detail: 'Entidad actualizada correctamente',
        life: 3000
      });
    } else {
      setEntidades([
        ...entidades, 
        { 
          ...formData, 
          id: Date.now(),
          fechaRegistro: formData.fechaRegistro.toISOString().split('T')[0]
        }
      ]);
      toast.current.show({
        severity: 'success',
        summary: 'Creado',
        detail: 'Entidad creada correctamente',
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
          <h2 className="text-2xl font-bold text-gray-800">Listado de Entidades</h2>
          <Button
            label="Nueva Entidad"
            icon="pi pi-plus"
            className="p-button-primary"
            onClick={handleNew}
          />
        </div>

        <EntidadTable
          entidades={entidades}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Card>

      <EntidadDialog
        visible={dialogVisible}
        entidad={selectedEntidad}
        onHide={() => setDialogVisible(false)}
        onSave={handleSave}
      />
    </>
  );
};

export default Entidades;