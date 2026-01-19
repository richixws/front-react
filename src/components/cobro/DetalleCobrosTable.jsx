import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';

const DetalleCobrosTable = ({ cobros, totalComisiones }) => {
  const montoTemplate = (rowData, field) => {
    return `S/ ${rowData[field].toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const estadoLBTRTemplate = (rowData) => {
    if (!rowData.estadoLBTR || rowData.estadoLBTR === '-') {
      return <span className="text-gray-400">-</span>;
    }
    return (
      <Tag 
        value={rowData.estadoLBTR} 
        severity={rowData.estadoLBTR === 'LIQUIDADO' ? 'success' : 'warning'}
      />
    );
  };

  return (
    <div>
      <DataTable
        value={cobros}
        className="p-datatable-sm"
        emptyMessage="No hay comisiones calculadas"
      >
        <Column field="codEntidad" header="CÓD. ENTIDAD" />
        <Column field="nombreEntidad" header="NOMBRE ENTIDAD" />
        <Column field="numTx" header="# TX" align="center" />
        <Column 
          field="costoFijo" 
          header="COSTO FIJO" 
          body={(rowData) => montoTemplate(rowData, 'costoFijo')} 
          align="right"
        />
        <Column 
          field="costoVariable" 
          header="COSTO VARIABLE" 
          body={(rowData) => montoTemplate(rowData, 'costoVariable')} 
          align="right"
        />
        <Column 
          field="totalComision" 
          header="TOTAL COMISIÓN" 
          body={(rowData) => montoTemplate(rowData, 'totalComision')} 
          align="right"
        />
        <Column field="nroRefLBTR" header="REF. LBTR" />
        <Column field="estadoLBTR" header="ESTADO LBTR" body={estadoLBTRTemplate} />
      </DataTable>

      {cobros.length > 0 && (
        <div className="mt-4 flex justify-end p-4 bg-gray-50 rounded">
          <div className="text-right">
            <span className="text-sm text-gray-600">Total Comisiones</span>
            <div className="text-2xl font-bold text-blue-600 mt-1">
              S/ {totalComisiones.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DetalleCobrosTable;