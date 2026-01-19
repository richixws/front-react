import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { Button } from 'primereact/button';
import { useState, useEffect } from 'react';

const LiquidacionDialog = ({ visible, onHide, onSave }) => {
  const [formData, setFormData] = useState({
    fecha: new Date(),
    institucion: '',
    tipo: 'TX',
    monto: 0,
    numTx: 0
  });

  const tipoOptions = [
    { label: 'TX', value: 'TX' },
    { label: 'SWITCH FEE', value: 'SWITCH FEE' }
  ];

  const institucionOptions = [
    { label: '0001 - BANCO CENTRAL', value: '0001' },
    { label: '0002 - BANCO NACIONAL', value: '0002' },
    { label: '0003 - BANCO COMERCIAL', value: '0003' }
  ];

  useEffect(() => {
    if (!visible) {
      setFormData({
        fecha: new Date(),
        institucion: '',
        tipo: 'TX',
        monto: 0,
        numTx: 0
      });
    }
  }, [visible]);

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
      header="Nueva Liquidación"
      visible={visible}
      style={{ width: '450px' }}
      onHide={onHide}
      footer={dialogFooter}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="fecha" className="block text-sm font-medium text-gray-700 mb-2">
            Fecha
          </label>
          <Calendar
            id="fecha"
            value={formData.fecha}
            onChange={(e) => setFormData({ ...formData, fecha: e.value })}
            className="w-full"
            dateFormat="yy-mm-dd"
            showIcon
            required
          />
        </div>

        <div>
          <label htmlFor="institucion" className="block text-sm font-medium text-gray-700 mb-2">
            Institución
          </label>
          <Dropdown
            id="institucion"
            value={formData.institucion}
            options={institucionOptions}
            onChange={(e) => setFormData({ ...formData, institucion: e.value })}
            className="w-full"
            placeholder="Seleccionar institución"
            required
          />
        </div>

        <div>
          <label htmlFor="tipo" className="block text-sm font-medium text-gray-700 mb-2">
            Tipo
          </label>
          <Dropdown
            id="tipo"
            value={formData.tipo}
            options={tipoOptions}
            onChange={(e) => setFormData({ ...formData, tipo: e.value })}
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
          <label htmlFor="numTx" className="block text-sm font-medium text-gray-700 mb-2">
            Número de Transacciones
          </label>
          <InputNumber
            id="numTx"
            value={formData.numTx}
            onValueChange={(e) => setFormData({ ...formData, numTx: e.value })}
            className="w-full"
            min={0}
            required
          />
        </div>
      </form>
    </Dialog>
  );
};

export default LiquidacionDialog;