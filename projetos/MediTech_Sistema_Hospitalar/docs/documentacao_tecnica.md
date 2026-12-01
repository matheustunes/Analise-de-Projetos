# Documentação técnica — MediTech

## 1. Visão do produto
O MediTech é um protótipo web de monitoramento hospitalar. Centraliza visualmente leituras fictícias de pacientes, estados de dispositivos e eventos de alerta, além de apresentar módulos conceituais de integração EHR e auditoria.

## 2. Escopo funcional
1. **Monitoramento:** exibir frequência cardíaca, SpO₂ e temperatura ilustrativas; mostrar data/recência da atualização.
2. **Pacientes:** cadastrar registros demonstrativos, pesquisar e filtrar pacientes, consultar resumo.
3. **Dispositivos:** listar equipamentos, filtrar por conectividade, visualizar e alterar o estado simulado.
4. **Alertas:** listar eventos, filtrar por prioridade/estado, confirmar recebimento e registrar auditoria.
5. **Integração EHR:** demonstrar estado de conectores e uma sincronização simulada. Nenhuma API externa é chamada.
6. **Segurança e auditoria:** apresentar políticas previstas e histórico local de ações.

## 3. Requisitos funcionais
| ID | Requisito |
|---|---|
| RF01 | O sistema deve apresentar um painel de resumo dos pacientes, dispositivos e alertas. |
| RF02 | O sistema deve permitir navegar entre os módulos por menu. |
| RF03 | O sistema deve permitir cadastrar um paciente demonstrativo com nome, idade, leito e estado inicial. |
| RF04 | O sistema deve permitir pesquisar e filtrar pacientes. |
| RF05 | O sistema deve apresentar leituras ilustrativas de sinais vitais por paciente. |
| RF06 | O sistema deve apresentar a lista de dispositivos e seu estado de conectividade. |
| RF07 | O sistema deve permitir alterar o estado simulado de um dispositivo. |
| RF08 | O sistema deve listar e filtrar alertas por texto, prioridade e confirmação. |
| RF09 | O sistema deve registrar o reconhecimento de um alerta e atualizar os contadores. |
| RF10 | O sistema deve apresentar o estado simulado da integração EHR e do gateway. |
| RF11 | O sistema deve simular a conclusão de uma sincronização quando o conector EHR estiver ativo. |
| RF12 | O sistema deve registrar eventos relevantes no histórico de auditoria local. |
| RF13 | O sistema deve permitir exportar relatórios em CSV. |
| RF14 | O sistema deve manter os dados demonstrativos no armazenamento local do navegador. |

## 4. Requisitos não funcionais
| ID | Requisito | Critério proposto |
|---|---|---|
| RNF01 | Usabilidade | Navegação por módulos e rótulos claros, com mensagens de confirmação/erro. |
| RNF02 | Responsividade | Interface adaptável a telas desktop, tablet e celular. |
| RNF03 | Desempenho | Para o volume de demonstração, renderização das listas sem dependências de backend. |
| RNF04 | Integridade | Validar campos obrigatórios e tipos básicos no formulário de cadastro. |
| RNF05 | Privacidade | Utilizar apenas dados fictícios; não inserir dados clínicos reais. |
| RNF06 | Segurança | A interface não substitui autenticação real; produção exige backend, identidade e autorização. |
| RNF07 | Rastreabilidade | Registrar localmente ações importantes, como confirmação de alerta e alteração de dispositivo. |
| RNF08 | Interoperabilidade | Integração HL7 FHIR é prevista conceitualmente, mas não implementada neste protótipo. |
| RNF09 | Compatibilidade | Executar em navegadores modernos com suporte a HTML5, CSS e JavaScript. |

## 5. Atores
- **Profissional de saúde:** consulta pacientes, visualiza sinais vitais, acompanha alertas e reconhece seu recebimento.
- **Administrador do sistema:** gerencia usuários, parâmetros e permissões em uma futura versão de produção.
- **Técnico de suporte:** consulta conectividade, telemetria, firmware e ocorrências de manutenção.
- **Dispositivo médico conectado:** fornece sinais vitais, telemetria e estado do equipamento; pode receber atualização OTA quando suportada.
- **Sistema EHR:** sistema externo responsável por trocar informações clínicas por uma interface acordada.
- **Serviço de integração:** componente lógico futuro que valida, transforma e sincroniza mensagens.

## 6. Arquitetura proposta
A versão entregue é uma aplicação frontend estática: HTML apresenta os componentes, CSS define o design responsivo e JavaScript gerencia estado, navegação e eventos. O `localStorage` é usado apenas para persistir dados fictícios no navegador.

Uma arquitetura de produção recomendada separaria:
1. Interface web.
2. API/backend com autenticação e autorização.
3. Banco de dados clínicos e operacionais, com trilha de auditoria.
4. Serviço de ingestão de mensagens de dispositivos.
5. Motor de regras e gerenciamento de alertas.
6. Adaptador de interoperabilidade EHR/HL7 FHIR.
7. Serviço de identidade, monitoramento, backup e gestão segura de firmware.

## 7. Regras de negócio propostas
- Cada paciente possui identificador interno único.
- Cada dispositivo possui identificador único e deve ter associação explícita com paciente/leito quando estiver em uso clínico.
- A confirmação do alerta significa reconhecimento, não resolução clínica.
- Dados sem atualização recente devem ser identificados como potencialmente desatualizados em uma versão real.
- A plataforma deve validar origem, integridade, timestamp e associação dos dados recebidos.
- Perfis de acesso devem aplicar o princípio do menor privilégio.
- Atualizações OTA, se implementadas, exigem assinatura/verificação de integridade, compatibilidade, registro de versão e estratégia de recuperação.
- Os limiares clínicos devem ser definidos e validados por responsáveis clínicos; os valores exibidos neste protótipo são fictícios.

## 8. Plano de testes sugerido
| Teste | Ação | Resultado esperado |
|---|---|---|
| CT01 | Abrir `index.html` | Dashboard renderizado sem erro de navegação. |
| CT02 | Navegar pelos módulos | Conteúdo e breadcrumb correspondem à tela selecionada. |
| CT03 | Cadastrar paciente válido | Novo registro aparece na lista e nos indicadores. |
| CT04 | Enviar cadastro sem campos obrigatórios | Navegador impede submissão e aponta os campos. |
| CT05 | Pesquisar paciente | Lista é filtrada conforme o texto digitado. |
| CT06 | Filtrar dispositivos offline | Apenas dispositivos desconectados aparecem. |
| CT07 | Alterar estado de dispositivo | Estado, indicadores e auditoria são atualizados. |
| CT08 | Confirmar alerta | Alerta deixa de constar como pendente e auditoria recebe evento. |
| CT09 | Desativar EHR e tentar sincronizar | Aplicação informa que o conector precisa estar ativo. |
| CT10 | Exportar CSV | Arquivo é baixado com cabeçalhos e linhas. |
| CT11 | Recarregar página após alteração | Dados demonstrativos persistidos no navegador continuam disponíveis. |
| CT12 | Usar tela estreita | Layout se adapta sem perda essencial de conteúdo. |

## 9. Limitações conhecidas
- Não há backend, banco de dados remoto ou autenticação real.
- A integração EHR/HL7 FHIR é simulada.
- Os dispositivos não transmitem dados reais; sinais vitais são exemplos estáticos.
- Os alertas não são validados clinicamente e não devem orientar tratamento.
- A auditoria é local e pode ser alterada pelo usuário do navegador; não serve como trilha de auditoria de produção.
- O sistema não implementa controles regulatórios de dispositivo médico.

## 10. Evolução futura
1. Criar API REST segura e banco de dados.
2. Implementar autenticação multifator e autorização baseada em função.
3. Implementar ingestão autenticada de dispositivos e controle de timestamps.
4. Criar regras clínicas validadas, escalonamento e confirmação de alertas.
5. Implementar integração FHIR com ambiente de teste e consentimento/permissões apropriados.
6. Proteger logs, segredos, backups e atualizações de firmware.
7. Realizar análise de riscos, testes de segurança, validação de usabilidade e avaliação regulatória.
