import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { Button } from 'primereact/button';
import { useState, useEffect } from 'react';

const EntidadDialog = ({ visible, entidad, onHide, onSave }) => {
  const [formData, setFormData] = useState({
    codigo: '',
    nombre: '',
    estado: 'Activo',
    fechaRegistro: new Date()
  });

  const estadoOptions = [
    { label: 'Activo', value: 'Activo' },
    { label: 'Inactivo', value: 'Inactivo' }
  ];

  useEffect(() => {
    if (entidad) {
      setFormData({
        ...entidad,
        fechaRegistro: new Date(entidad.fechaRegistro)
      });
    } else {
      setFormData({
        codigo: '',
        nombre: '',
        estado: 'Activo',
        fechaRegistro: new Date()
      });
    }
  }, [entidad]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const dialogFooter = (
    <div className="flex justify-end gap-2">
      <Button
        label="Cancelar"
        icon="pi pi-times"
        onClick={onHide}
        className="p-button-text"
      />
      <Button
        label="Guardar"
        icon="pi pi-check"
        onClick={handleSubmit}
        className="p-button-primary"
      />
    </div>
  );

  return (
    <Dialog
      header={entidad ? 'Editar Entidad' : 'Nueva Entidad'}
      visible={visible}
      style={{ width: '450px' }}
      onHide={onHide}
      footer={dialogFooter}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="codigo" className="block text-sm font-medium text-gray-700 mb-2">
            Código
          </label>
          <InputText
            id="codigo"
            value={formData.codigo}
            onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
            className="w-full"
            placeholder="0001"
            required
          />
        </div>

        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
            Nombre
          </label>
          <InputText
            id="nombre"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            className="w-full"
            placeholder="BANCO CENTRAL"
            required
          />
        </div>

        <div>
          <label htmlFor="estado" className="block text-sm font-medium text-gray-700 mb-2">
            Estado
          </label>
          <Dropdown
            id="estado"
            value={formData.estado}
            options={estadoOptions}
            onChange={(e) => setFormData({ ...formData, estado: e.value })}
            className="w-full"
          />
        </div>

        <div>
          <label htmlFor="fechaRegistro" className="block text-sm font-medium text-gray-700 mb-2">
            Fecha de Registro
          </label>
          <Calendar
            id="fechaRegistro"
            value={formData.fechaRegistro}
            onChange={(e) => setFormData({ ...formData, fechaRegistro: e.value })}
            className="w-full"
            dateFormat="dd/mm/yy"
            showIcon
          />
        </div>
      </form>
    </Dialog>
  );
};

export default EntidadDialog;