export function StatusBadge({ status }) {
 const type = /cr[ií]tico|parada|problema|reprovado|atrasado/i.test(status) ? 'danger' : /alerta|aguardando|andamento|instabilidade|separando/i.test(status) ? 'warning' : /operacional|online|conclu[ií]do|aprovado|enviado|operando/i.test(status) ? 'success' : 'neutral';
 return <span className={`status-badge ${type}`}>{status}</span>;
}
