import { Dialog } from 'primereact/dialog';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';

const CobrosDialog = ({ visible, periodo, cobros, onHide }) => {
  const montoTemplate = (rowData) => {
    return `S/ ${rowData.monto.toFixed(2)}`;
  };

  const tipoTemplate = (rowData) => {
    return rowData.tipo;
  };

  const dialogHeader = (
    <div>
      <h3 className="text-xl font-bold">Cobros del Periodo {periodo?.periodo}</h3>
      <p className="text-sm text-gray-500 mt-1">Detalle de cobros registrados</p>
    </div>
  );

  const dialogFooter = (
    <div className="flex justify-end">
      <Button
        label="Cerrar"
        icon="pi pi-times"
        onClick={onHide}
        className="p-button-text"
      />
    </div>
  );

  return (
    <Dialog
      header={dialogHeader}
      visible={visible}
      style={{ width: '800px' }}
      onHide={onHide}
      footer={dialogFooter}
      maximizable
    >
      <DataTable
        value={cobros}
        className="p-datatable-sm"
        emptyMessage="No hay cobros registrados para este periodo"
      >
        <Column field="fecha" header="FECHA" sortable />
        <Column field="entidad" header="ENTIDAD" sortable />
        <Column field="tipo" header="TIPO" body={tipoTemplate} sortable />
        <Column field="monto" header="MONTO" body={montoTemplate} sortable />
      </DataTable>

      <div className="mt-4 p-4 bg-gray-50 rounded">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-gray-700">Total:</span>
          <span className="text-xl font-bold text-gray-900">
            S/ {cobros.reduce((sum, c) => sum + c.monto, 0).toFixed(2)}
          </span>
        </div>
      </div>
    </Dialog>
  );
};

export default CobrosDialog;