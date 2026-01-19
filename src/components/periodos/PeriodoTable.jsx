import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';

const PeriodoTable = ({ periodos, onVerCobros }) => {
  const fechaCobroTemplate = (rowData) => {
    return rowData.fechaCobro || '-';
  };

  const estadoTemplate = (rowData) => {
    const severity = rowData.estado === 'PROCESO' ? 'warning' : 'success';
    return (
      <Tag
        value={rowData.estado}
        severity={severity}
        className="text-sm"
      />
    );
  };

  const accionesTemplate = (rowData) => {
    return (
      <Button
        label="Ver Cobros"
        icon="pi pi-file"
        className="p-button-text p-button-sm"
        onClick={() => onVerCobros(rowData)}
      />
    );
  };

  return (
    <DataTable
      value={periodos}
      paginator
      rows={10}
      className="p-datatable-sm"
      emptyMessage="No hay periodos registrados"
    >
      <Column field="periodo" header="PERIODO" sortable />
      <Column field="fechaCobro" header="FECHA DE COBRO" body={fechaCobroTemplate} sortable />
      <Column field="estado" header="ESTADO" body={estadoTemplate} sortable />
      <Column header="ACCIONES" body={accionesTemplate} />
    </DataTable>
  );
};

export default PeriodoTable;