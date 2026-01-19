import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { Button } from 'primereact/button';

const LiquidacionTable = ({ liquidaciones, onDelete }) => {
  const tipoTemplate = (rowData) => {
    if (rowData.tipo === 'TX') {
      return <Tag value="TX" severity="info" className="text-sm" />;
    }
    return <span className="text-sm text-gray-700">{rowData.tipo}</span>;
  };

  const montoTemplate = (rowData) => {
    return `S/ ${rowData.monto.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const dcTemplate = (rowData) => {
    return (
      <Button
        icon="pi pi-file"
        rounded
        text
        severity="danger"
        className="w-8 h-8"
        tooltip="Documento"
      />
    );
  };

  const accionesTemplate = (rowData) => {
    return (
      <Button
        icon="pi pi-trash"
        rounded
        text
        severity="danger"
        onClick={() => onDelete(rowData)}
        tooltip="Eliminar"
      />
    );
  };

  return (
    <DataTable
      value={liquidaciones}
      paginator
      rows={10}
      className="p-datatable-sm"
      emptyMessage="No hay liquidaciones registradas"
    >
      <Column field="fecha" header="FECHA" sortable />
      <Column field="institucion" header="INSTITUCIÓN" sortable />
      <Column field="tipo" header="TIPO" body={tipoTemplate} sortable />
      <Column field="monto" header="MONTO" body={montoTemplate} sortable align="right" />
      <Column field="numTx" header="# TX" sortable align="center" />
      <Column header="D/C" body={dcTemplate} align="center" />
      <Column header="ACCIONES" body={accionesTemplate} align="center" />
    </DataTable>
  );
};

export default LiquidacionTable;