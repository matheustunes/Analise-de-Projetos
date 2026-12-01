# MediTech — Sistema de Monitoramento Hospitalar

Projeto acadêmico demonstrativo de uma plataforma web para monitoramento hospitalar. A aplicação simula um painel profissional com pacientes, sinais vitais ilustrativos, dispositivos conectados, alertas, integração EHR e auditoria.

## Como executar

1. Extraia o arquivo ZIP.
2. Abra `index.html` em um navegador atualizado.
3. Não é necessário instalar dependências ou iniciar um servidor.
4. Para uma experiência local mais consistente, pode usar a extensão Live Server do VS Code.

## Funcionalidades incluídas

- Dashboard com indicadores, gráfico de sinais vitais e alertas pendentes.
- Cadastro demonstrativo de pacientes, pesquisa e filtros.
- Tela de monitoramento com leituras simuladas.
- Inventário de dispositivos, filtro de conectividade e edição de estado.
- Gestão de alertas e confirmação de recebimento.
- Tela de integração EHR com fluxo de sincronização simulado.
- Tela de segurança e auditoria com histórico de eventos.
- Exportação CSV de pacientes, alertas, auditoria e relatório.
- Persistência local de dados demonstrativos usando `localStorage`.
- Layout responsivo para desktop, tablet e celular.
- Documentação UML em PlantUML e guia dos diagramas em `uml/`.

## Limitações e segurança

**Este projeto é um protótipo acadêmico, não um dispositivo médico e não um sistema clínico validado.** Os nomes, leituras, alertas e estados são fictícios. Não use a aplicação para decisões médicas nem insira dados pessoais ou clínicos reais.

O protótipo não implementa autenticação real, controle de acesso no servidor, criptografia de ponta a ponta, conexão real com dispositivos ou integração efetiva com EHR/HL7 FHIR. Os botões de integração e os registros são simulações locais. Em produção, seria necessário backend seguro, banco de dados, gestão de identidade, API autenticada, auditoria protegida, validação clínica e avaliação regulatória aplicável.

## Estrutura

- `index.html` — estrutura da interface.
- `styles.css` — identidade visual e responsividade.
- `app.js` — dados demonstrativos, navegação, filtros e interações.
- `uml/` — diagramas PlantUML de casos de uso, classes, sequência e atividades.
- `docs/` — descrição funcional, requisitos, arquitetura e plano de testes.

## Dados locais

O protótipo guarda as alterações no `localStorage` do navegador. Para reiniciar os dados de demonstração, limpe os dados do site no navegador ou execute no console:

```js
localStorage.removeItem("mt_patients");
localStorage.removeItem("mt_devices");
localStorage.removeItem("mt_alerts");
localStorage.removeItem("mt_audit");
location.reload();
```

## Tecnologias

HTML5, CSS3 e JavaScript puro. A interface usa SVG para o gráfico. A fonte DM Sans/Manrope é carregada do Google Fonts quando há conexão com a internet; o sistema usa fontes alternativas caso não consiga carregar.
