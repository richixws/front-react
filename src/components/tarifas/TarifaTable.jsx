import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';

const TarifaTable = ({ tarifas, onEdit, onDelete }) => {
  const montoTemplate = (rowData) => {
    return `S/ ${rowData.monto.toFixed(2)}`;
  };

  const estadoTemplate = (rowData) => {
    return (
      <Tag
        value={rowData.estado}
        severity={rowData.estado === 'Activo' ? 'success' : 'danger'}
        className="text-sm"
      />
    );
  };

  const accionesTemplate = (rowData) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pencil"
          className="p-button-text p-button-rounded"
          onClick={() => onEdit(rowData)}
          tooltip="Editar"
        />
        <Button
          icon="pi pi-trash"
          className="p-button-text p-button-rounded p-button-danger"
          onClick={() => onDelete(rowData)}
          tooltip="Eliminar"
        />
      </div>
    );
  };

  return (
    <DataTable
      value={tarifas}
      paginator
      rows={5}
      rowsPerPageOptions={[5, 10, 25, 50]}
      className="p-datatable-sm"
      emptyMessage="No hay tarifas registradas"
    >
      <Column field="codigo" header="CÓDIGO" sortable />
      <Column field="nombre" header="NOMBRE" sortable />
      <Column field="monto" header="MONTO" body={montoTemplate} sortable />
      <Column field="estado" header="ESTADO" body={estadoTemplate} sortable />
      <Column header="ACCIONES" body={accionesTemplate} />
    </DataTable>
  );
};

export default TarifaTable;