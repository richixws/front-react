import { Dropdown } from 'primereact/dropdown';
import { Tag } from 'primereact/tag';

const PeriodoSelector = ({ periodos, selectedPeriodo, onPeriodoChange }) => {
  const periodoTemplate = (option) => {
    if (!option) return null;
    return (
      <div className="flex items-center justify-between">
        <span>{option.periodo}</span>
        <Tag 
          value={option.estado} 
          severity={option.estado === 'PROCESO' ? 'warning' : 'success'}
        />
      </div>
    );
  };

  return (
    <div className="flex items-center gap-4">
      <Dropdown
        value={selectedPeriodo}
        options={periodos}
        onChange={(e) => onPeriodoChange(e.value)}
        optionLabel="periodo"
        placeholder="Seleccionar periodo"
        className="w-64"
        itemTemplate={periodoTemplate}
      />
      {selectedPeriodo && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Estado:</span>
          <Tag 
            value={selectedPeriodo.estado} 
            severity={selectedPeriodo.estado === 'PROCESO' ? 'warning' : 'success'}
          />
        </div>
      )}
    </div>
  );
};

export default PeriodoSelector;