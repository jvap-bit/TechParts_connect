export const sectors = [
  { id: 'producao', name: 'Produção' }, { id: 'manutencao', name: 'Manutenção' },
  { id: 'qualidade', name: 'Qualidade' }, { id: 'logistica', name: 'Logística' },
  { id: 'engenharia', name: 'Engenharia' }, { id: 'ti', name: 'Tecnologia da Informação' },
];
export const initialDB = {
  producao: { metaDia: 1000, ordens: [
    { id: 1025, produto: 'Engrenagem X', meta: 500, produzido: 320, maquina: 'CNC-03', status: 'Em produção' },
    { id: 1026, produto: 'Eixo Y', meta: 200, produzido: 180, maquina: 'Torno-02', status: 'Em produção' },
    { id: 1027, produto: 'Suporte Z', meta: 300, produzido: 0, maquina: 'CNC-01', status: 'Aguardando' },
  ], maquinas: [{ nome: 'CNC-01', status: 'Operando' }, { nome: 'CNC-03', status: 'Parada' }, { nome: 'Torno-02', status: 'Operando' }] },
  qualidade: { inspecoes: [
    { id: 45, op: 1025, produto: 'Engrenagem X', lote: 'L-045', quantidade: 500, status: 'Aguardando', resultado: '' },
    { id: 46, op: 1026, produto: 'Eixo Y', lote: 'L-046', quantidade: 200, status: 'Em inspeção', resultado: '' },
    { id: 47, op: 1024, produto: 'Suporte Z', lote: 'L-044', quantidade: 300, status: 'Concluída', resultado: 'Aprovado' },
  ], naoConformidades: [{ id: 1, produto: 'Eixo Y', problema: 'Medida fora da especificação', responsavel: 'Produção', status: 'Em análise' }] },
  logistica: { estoque: [
    { id: 1, item: 'Aço 1020', quantidade: 850, unidade: 'kg', minimo: 300 },
    { id: 2, item: 'Parafuso M8', quantidade: 1240, unidade: 'un', minimo: 500 },
    { id: 3, item: 'Rolamento 6204', quantidade: 18, unidade: 'un', minimo: 25 },
    { id: 4, item: 'Embalagem tipo A', quantidade: 35, unidade: 'un', minimo: 50 },
  ], expedicoes: [{ id: 1, op: 1025, produto: 'Engrenagem X', lote: 'L-045', quantidade: 500, status: 'Liberado' }, { id: 2, op: 1024, produto: 'Suporte Z', lote: 'L-044', quantidade: 300, status: 'Separando' }] },
  engenharia: { analises: [{ id: 15, titulo: 'Variação no diâmetro da Engrenagem X', origem: 'Qualidade', status: 'Em análise' }, { id: 16, titulo: 'Revisar sequência de usinagem do Eixo Y', origem: 'Produção', status: 'Recebido' }], documentos: [{ id: 1, produto: 'Engrenagem X', documento: 'Desenho técnico', revisao: 'REV. 03', status: 'Atualizado' }, { id: 2, produto: 'Eixo Y', documento: 'Desenho técnico', revisao: 'REV. 02', status: 'Revisão necessária' }] },
  ti: { equipamentos: [{ id: 1, nome: 'PC-PROD-01', setor: 'Produção', status: 'Online' }, { id: 2, nome: 'PC-QUAL-02', setor: 'Qualidade', status: 'Com problema' }], servicos: [{ id: 1, nome: 'TechParts Connect', status: 'Operacional' }, { id: 2, nome: 'Rede interna', status: 'Operacional' }, { id: 3, nome: 'Servidor de arquivos', status: 'Instabilidade' }] },
  mensagens: [
    { id: 1001, de: 'Engenharia', para: 'Produção', assunto: 'Parada programada da linha 3', prioridade: 'Normal', texto: 'Manutenção preventiva prevista para 14h.', data: '03/09/2026 09:00', lida: false },
    { id: 1002, de: 'Produção', para: 'Logística', assunto: 'Falta de componente M8', prioridade: 'Alta', texto: 'Estoque abaixo do mínimo. Precisamos de reposição para continuar a ordem.', data: '03/09/2026 09:12', lida: false },
  ],
  chamados: [
    { id: 201, titulo: 'CNC-03 parada durante produção', descricao: 'A máquina CNC-03 parou durante a fabricação e precisa de verificação.', origem: 'Produção', setor: 'Manutenção', prioridade: 'Alta', status: 'Aberto' },
    { id: 202, titulo: 'Computador da linha 2 não inicia', descricao: 'O computador não inicia após tentativa de reinicialização.', origem: 'Produção', setor: 'Tecnologia da Informação', prioridade: 'Normal', status: 'Em andamento' },
  ],
  tarefas: [
    { id: 301, titulo: 'Verificar sensor da CNC-03', descricao: 'Conferir o sensor e registrar o resultado.', origem: 'Produção', setor: 'Manutenção', prioridade: 'Alta', prazo: '2026-11-25', status: 'A fazer' },
    { id: 302, titulo: 'Inspecionar lote LT-45', descricao: 'Realizar inspeção dimensional do lote LT-45.', origem: 'Produção', setor: 'Qualidade', prioridade: 'Média', prazo: '2026-11-26', status: 'Em andamento' },
  ],
};
