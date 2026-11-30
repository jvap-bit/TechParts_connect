import { useState } from 'react';

const defaultValues = { name: '', type: 'Usinagem', status: 'Operacional', temperature: '', rpm: '' };

export function AddMachineForm({ onAddMachine }) {
  const [values, setValues] = useState(defaultValues);
  const [message, setMessage] = useState('');
  function update(field, value) {
    setValues(current => ({ ...current, [field]: value }));
    setMessage('');
  }
  function handleSubmit(event) {
    event.preventDefault();
    const name = values.name.trim();
    const temperature = Number(values.temperature);
    const rpm = Number(values.rpm);
    if (!name || values.temperature === '' || values.rpm === '' || !Number.isFinite(temperature) || !Number.isFinite(rpm) || temperature < 0 || rpm < 0) {
      setMessage('Preencha todos os campos com valores válidos e não negativos.');
      return;
    }
    onAddMachine({
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `m-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name, type: values.type, status: values.status, temperature, rpm,
    });
    setValues(defaultValues);
    setMessage('Máquina cadastrada com sucesso.');
  }
  return (
    <form className="add-machine-form" onSubmit={handleSubmit}>
      <div className="form-title"><div><span className="section-kicker">CADASTRO DE EQUIPAMENTOS</span><h2>Cadastrar Nova Máquina</h2></div><span className="online-label">● PERSISTÊNCIA ATIVA</span></div>
      <div className="form-fields">
        <label className="field field-name">Nome da máquina<input required maxLength={80} type="text" placeholder="Ex.: Torno CNC - 05" value={values.name} onChange={e => update('name', e.target.value)} /></label>
        <label className="field">Setor<select value={values.type} onChange={e => update('type', e.target.value)}><option>Usinagem</option><option>Estamparia</option><option>Montagem</option><option>Moldagem</option><option>Injeção</option></select></label>
        <label className="field">Status inicial<select value={values.status} onChange={e => update('status', e.target.value)}><option>Operacional</option><option>Alerta</option><option>Crítico</option></select></label>
        <label className="field">Temperatura (°C)<input required type="number" min="0" step="any" placeholder="42" value={values.temperature} onChange={e => update('temperature', e.target.value)} /></label>
        <label className="field">Rotação (RPM)<input required type="number" min="0" step="any" placeholder="1800" value={values.rpm} onChange={e => update('rpm', e.target.value)} /></label>
        <button type="submit" className="btn-submit">+ Adicionar ao Painel</button>
      </div>
      {message && <p className="form-message" role="status">{message}</p>}
    </form>
  );
}
