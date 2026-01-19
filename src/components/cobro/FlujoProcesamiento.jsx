import { Card } from 'primereact/card';
import { Button } from 'primereact/button';

const FlujoProcesamiento = ({ workflow, onCalcular, onEnviarLBTR, onEnviarSisventas }) => {
  const stepClass = (step) => {
    const baseClass = "p-6 rounded-lg border-2 transition-all h-full";
    if (step.completado) {
      return `${baseClass} border-green-500 bg-green-50`;
    }
    if (step.activo) {
      return `${baseClass} border-blue-500 bg-blue-50`;
    }
    return `${baseClass} border-gray-200 bg-white`;
  };

  const iconClass = (step) => {
    if (step.completado) return "text-green-600";
    if (step.activo) return "text-blue-600";
    return "text-gray-400";
  };

  return (
    <div className="flex items-center gap-6">
      {/* Paso 1: Calcular Comisiones */}
      <div className="flex-1">
        <Card className={stepClass(workflow.paso1)}>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <i className={`pi ${workflow.paso1.completado ? 'pi-check-circle' : 'pi-calculator'} text-2xl ${iconClass(workflow.paso1)}`}></i>
              <h3 className="font-semibold text-gray-800">1. Calcular Comisiones</h3>
            </div>
            <p className="text-sm text-gray-600">
              Sumariza las comisiones del mes por entidades
            </p>
            <Button
              label={workflow.paso1.completado ? "Completado" : "Calcular"}
              icon={workflow.paso1.completado ? "pi pi-check" : "pi pi-calculator"}
              onClick={onCalcular}
              disabled={workflow.paso1.completado || !workflow.paso1.activo}
              className={workflow.paso1.completado ? "p-button-success" : "p-button-outlined"}
            />
          </div>
        </Card>
      </div>

      {/* Flecha */}
      <div className="flex items-center justify-center flex-shrink-0">
        <i className="pi pi-arrow-right text-3xl text-gray-400"></i>
      </div>

      {/* Paso 2: Enviar al LBTR */}
      <div className="flex-1">
        <Card className={stepClass(workflow.paso2)}>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <i className={`pi ${workflow.paso2.completado ? 'pi-check-circle' : 'pi-send'} text-2xl ${iconClass(workflow.paso2)}`}></i>
              <h3 className="font-semibold text-gray-800">2. Enviar al LBTR</h3>
            </div>
            <p className="text-sm text-gray-600">
              Envía instrucciones de liquidación al LBTR
            </p>
            <Button
              label={workflow.paso2.completado ? "Liquidado" : "Enviar"}
              icon={workflow.paso2.completado ? "pi pi-check" : "pi pi-send"}
              onClick={onEnviarLBTR}
              disabled={workflow.paso2.completado || !workflow.paso2.activo}
              className={workflow.paso2.completado ? "p-button-success" : ""}
            />
          </div>
        </Card>
      </div>

      {/* Flecha */}
      <div className="flex items-center justify-center flex-shrink-0">
        <i className="pi pi-arrow-right text-3xl text-gray-400"></i>
      </div>

      {/* Paso 3: Enviar a Sisventas */}
      <div className="flex-1">
        <Card className={stepClass(workflow.paso3)}>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <i className={`pi ${workflow.paso3.completado ? 'pi-check-circle' : 'pi-file-export'} text-2xl ${iconClass(workflow.paso3)}`}></i>
              <h3 className="font-semibold text-gray-800">3. Enviar a Sisventas</h3>
            </div>
            <p className="text-sm text-gray-600">
              Genera archivo CSV y cierra el periodo
            </p>
            <Button
              label={workflow.paso3.completado ? "Cerrado" : "Enviar"}
              icon={workflow.paso3.completado ? "pi pi-check" : "pi pi-download"}
              onClick={onEnviarSisventas}
              disabled={workflow.paso3.completado || !workflow.paso3.activo}
              className={workflow.paso3.completado ? "p-button-success" : ""}
            />
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FlujoProcesamiento;