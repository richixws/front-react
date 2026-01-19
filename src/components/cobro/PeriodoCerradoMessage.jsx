import { Message } from 'primereact/message';

const PeriodoCerradoMessage = ({ periodo }) => {
  return (
    <Message
      severity="info"
      className="w-full"
      content={
        <div className="flex items-center gap-3">
          <i className="pi pi-info-circle text-xl"></i>
          <div>
            <strong>Periodo Cerrado</strong>
            <p className="mt-1 text-sm">
              Este periodo ya fue procesado y cerrado el {periodo?.fechaCobro || '-'}.
            </p>
          </div>
        </div>
      }
    />
  );
};

export default PeriodoCerradoMessage;