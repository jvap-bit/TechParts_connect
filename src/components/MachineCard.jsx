import { useState } from 'react';
import { StatusBadge } from './StatusBadge';

export function MachineCard({ id, name, type, temperature, rpm, status, onStatusChange }) {
  // Estado local: o guia solicita que cada cartão conte suas próprias intervenções.
  const [maintenanceCount, setMaintenanceCount] = useState(0);

  return (
    <article className="machine-card">
      <div className="card-header">
        <h3>{name}</h3>
        <StatusBadge status={status} />
      </div>
      <div className="card-body">
        <p><span>Identificador</span><strong>{id}</strong></p>
        <p><span>Tipo</span><strong>{type}</strong></p>
        <p><span>Temperatura</span><strong>{temperature} °C</strong></p>
        {temperature > 80 && <div className="temp-alert" role="alert">⚠️ Alta Temperatura!</div>}
        <p><span>Rotação</span><strong>{rpm} RPM</strong></p>
        <p><span>Intervenções</span><strong>{maintenanceCount}</strong></p>
      </div>
      <div className="card-actions" aria-label={`Alterar status de ${name}`}>
        <button type="button" className={`btn-status btn-ok ${status === 'Operacional' ? 'selected' : ''}`} aria-pressed={status === 'Operacional'} onClick={() => onStatusChange(id, 'Operacional')}>Operacional</button>
        <button type="button" className={`btn-status btn-warn ${status === 'Alerta' ? 'selected' : ''}`} aria-pressed={status === 'Alerta'} onClick={() => onStatusChange(id, 'Alerta')}>Alerta</button>
        <button type="button" className={`btn-status btn-danger ${status === 'Crítico' ? 'selected' : ''}`} aria-pressed={status === 'Crítico'} onClick={() => onStatusChange(id, 'Crítico')}>Crítico</button>
      </div>
      <button type="button" className="btn-maintenance" onClick={() => setMaintenanceCount(count => count + 1)}>+ Registrar Manutenção</button>
    </article>
  );
}
