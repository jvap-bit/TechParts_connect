# TechParts Connect — arquitetura SmartProd

Esta versão foi reconstruída **sobre a base técnica do SmartProd Aulas 01–20**. O produto e as regras de negócio são do TechParts Connect.

## Base preservada do SmartProd
- React 19 + Vite e aplicação SPA.
- `src/App.jsx` como orquestrador da aplicação.
- Componentes reutilizáveis em `src/components/` (Container, HeaderFactory, SidebarNavigation, FooterFactory e novos componentes de domínio).
- Estado reativo com `useState`, efeitos com `useEffect` e listas com `map()`/`key`.
- Persistência local e restauração dos dados ao recarregar.
- Componentização e separação de responsabilidades, seguindo a progressão das Aulas 13–20.

## Funcionalidades TechParts adaptadas
- Acesso por usuário, cargo e um dos seis setores: Produção, Manutenção, Qualidade, Logística, Engenharia e TI.
- Dashboard integrado com ordens de produção, máquinas, qualidade, estoque e chamados.
- Comunicação entre setores, com caixas recebidas/enviadas e marcação de leitura.
- Chamados intersetoriais com fluxo Aberto → Em andamento → Concluído.
- Tarefas intersetoriais com fluxo A fazer → Em andamento → Aguardando → Concluído.
- Operações: inspeções, aprovação de lote, estoque e expedição.
- TechBot local para consulta de indicadores e aprendizado por instruções `ensinar: pergunta = resposta`.

## Executar no Windows
1. Instale Node.js LTS.
2. Extraia o ZIP e abra a pasta `TechParts-Connect-SmartProd` no VS Code.
3. No terminal, execute `npm install`.
4. Execute `npm run dev` e abra o endereço indicado pelo Vite.
5. Para gerar versão de produção, execute `npm run build`.

## Persistência e limites
Os dados são armazenados no `localStorage` do navegador. A demonstração mantém os dados no mesmo navegador/perfil e não sincroniza usuários em computadores diferentes. Não há API, banco de dados central, integração com sensores IoT nem treinamento de modelo de IA. O TechBot consulta os dados locais e guarda perguntas/respostas ensinadas localmente.

## Chaves locais
- `techparts_smartprod_db`: dados de operação, mensagens, chamados e tarefas.
- `techparts_smartprod_user`: sessão local do usuário.
- `techparts_techbot_learning`: conhecimentos ensinados ao TechBot.

Para reiniciar os dados de demonstração, remova essas três chaves em DevTools → Application → Local Storage.
