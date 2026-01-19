import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';

const EntidadTable = ({ entidades, onEdit, onDelete }) => {
  const estadoTemplate = (rowData) => {
    return (
      <Tag
        value={rowData.estado}
        severity={rowData.estado === 'Activo' ? 'success' : 'danger'}
        className="text-sm"
      />
    );
  };

  const fechaTemplate = (rowData) => {
    return new Date(rowData.fechaRegistro).toLocaleDateString('es-PE');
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
      value={entidades}
      paginator
      rows={10}
      className="p-datatable-sm"
      emptyMessage="No hay entidades registradas"
    >
      <Column field="codigo" header="CÓDIGO" sortable />
      <Column field="nombre" header="NOMBRE" sortable />
      <Column field="estado" header="ESTADO" body={estadoTemplate} sortable />
      <Column field="fechaRegistro" header="FECHA REGISTRO" body={fechaTemplate} sortable />
      <Column header="ACCIONES" body={accionesTemplate} />
    </DataTable>
  );
};

export default EntidadTable;