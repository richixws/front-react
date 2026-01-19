import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { useState, useEffect } from 'react';

const TarifaDialog = ({ visible, tarifa, onHide, onSave }) => {
  const [formData, setFormData] = useState({
    codigo: '',
    nombre: '',
    monto: 0,
    estado: 'Activo'
  });

  const estadoOptions = [
    { label: 'Activo', value: 'Activo' },
    { label: 'Inactivo', value: 'Inactivo' }
  ];

  useEffect(() => {
    if (tarifa) {
      setFormData(tarifa);
    } else {
      setFormData({
        codigo: '',
        nombre: '',
        monto: 0,
        estado: 'Activo'
      });
    }
  }, [tarifa]);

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
      header={tarifa ? 'Editar Tarifa' : 'Nueva Tarifa'}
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
            required
          />
        </div>

        <div>
          <label htmlFor="monto" className="block text-sm font-medium text-gray-700 mb-2">
            Monto
          </label>
          <InputNumber
            id="monto"
            value={formData.monto}
            onValueChange={(e) => setFormData({ ...formData, monto: e.value })}
            mode="currency"
            currency="PEN"
            locale="es-PE"
            className="w-full"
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
      </form>
    </Dialog>
  );
};

export default TarifaDialog;