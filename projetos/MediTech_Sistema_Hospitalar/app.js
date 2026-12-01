const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const initialPatients = [
 {id:"P-1042",name:"Mariana Oliveira",age:64,bed:"UTI · 04",condition:"Em observação",hr:112,spo2:91,temp:37.8,status:"attention",device:"MON-204",updated:"há 12 s"},
 {id:"P-1038",name:"Roberto Almeida",age:58,bed:"UTI · 02",condition:"Monitoramento contínuo",hr:78,spo2:97,temp:36.7,status:"stable",device:"MON-201",updated:"há 8 s"},
 {id:"P-1035",name:"Helena Santos",age:72,bed:"UTI · 06",condition:"Monitoramento contínuo",hr:84,spo2:96,temp:36.8,status:"stable",device:"MON-207",updated:"há 15 s"},
 {id:"P-1029",name:"Carlos Mendes",age:49,bed:"Semi-intensiva · 03",condition:"Atenção requerida",hr:104,spo2:93,temp:37.2,status:"attention",device:"MON-209",updated:"há 21 s"},
 {id:"P-1024",name:"Beatriz Lima",age:61,bed:"UTI · 01",condition:"Monitoramento contínuo",hr:73,spo2:98,temp:36.5,status:"stable",device:"MON-202",updated:"há 6 s"},
 {id:"P-1018",name:"Antônio Ferreira",age:67,bed:"Semi-intensiva · 05",condition:"Monitoramento contínuo",hr:88,spo2:95,temp:36.9,status:"stable",device:"MON-210",updated:"há 17 s"},
 {id:"P-1011",name:"Sofia Carvalho",age:54,bed:"UTI · 03",condition:"Monitoramento contínuo",hr:80,spo2:97,temp:36.6,status:"stable",device:"MON-203",updated:"há 10 s"},
 {id:"P-1007",name:"José Ribeiro",age:76,bed:"UTI · 08",condition:"Atenção requerida",hr:99,spo2:94,temp:37.1,status:"attention",device:"MON-211",updated:"há 30 s"}
];
const initialDevices = [
 {id:"MON-201",name:"Monitor multiparamétrico",patient:"Roberto Almeida",bed:"UTI · 02",type:"Monitor",status:"connected",battery:92,firmware:"3.4.2",last:"há 8 s"},
 {id:"MON-202",name:"Monitor multiparamétrico",patient:"Beatriz Lima",bed:"UTI · 01",type:"Monitor",status:"connected",battery:88,firmware:"3.4.2",last:"há 6 s"},
 {id:"MON-203",name:"Monitor multiparamétrico",patient:"Sofia Carvalho",bed:"UTI · 03",type:"Monitor",status:"connected",battery:76,firmware:"3.4.1",last:"há 10 s"},
 {id:"MON-204",name:"Monitor multiparamétrico",patient:"Mariana Oliveira",bed:"UTI · 04",type:"Monitor",status:"connected",battery:61,firmware:"3.4.2",last:"há 12 s"},
 {id:"MON-205",name:"Oxímetro conectado",patient:"—",bed:"Reserva",type:"Oxímetro",status:"connected",battery:95,firmware:"2.8.0",last:"há 18 s"},
 {id:"MON-206",name:"Monitor multiparamétrico",patient:"—",bed:"Reserva",type:"Monitor",status:"connected",battery:81,firmware:"3.4.2",last:"há 25 s"},
 {id:"MON-207",name:"Monitor multiparamétrico",patient:"Helena Santos",bed:"UTI · 06",type:"Monitor",status:"connected",battery:68,firmware:"3.4.2",last:"há 15 s"},
 {id:"MON-208",name:"Oxímetro conectado",patient:"—",bed:"Reserva",type:"Oxímetro",status:"warning",battery:18,firmware:"2.7.9",last:"há 2 min"},
 {id:"MON-209",name:"Monitor multiparamétrico",patient:"Carlos Mendes",bed:"Semi-intensiva · 03",type:"Monitor",status:"connected",battery:73,firmware:"3.4.2",last:"há 21 s"},
 {id:"MON-210",name:"Monitor multiparamétrico",patient:"Antônio Ferreira",bed:"Semi-intensiva · 05",type:"Monitor",status:"connected",battery:85,firmware:"3.4.2",last:"há 17 s"},
 {id:"MON-211",name:"Monitor multiparamétrico",patient:"José Ribeiro",bed:"UTI · 08",type:"Monitor",status:"offline",battery:0,firmware:"3.3.8",last:"há 14 min"},
 {id:"MON-212",name:"Bomba de infusão conectada",patient:"—",bed:"Reserva",type:"Bomba de infusão",status:"connected",battery:100,firmware:"1.9.4",last:"há 1 min"}
];
const initialAlerts = [
 {id:"ALT-3021",level:"critical",title:"SpO₂ abaixo do limite configurado",patient:"Mariana Oliveira",bed:"UTI · 04",device:"MON-204",detail:"Última leitura: 91% · limite ilustrativo definido no ambiente de demonstração.",time:"há 2 min",ack:false},
 {id:"ALT-3018",level:"critical",title:"Frequência cardíaca elevada",patient:"Mariana Oliveira",bed:"UTI · 04",device:"MON-204",detail:"Leitura ilustrativa: 112 bpm · requer avaliação profissional.",time:"há 4 min",ack:false},
 {id:"ALT-3012",level:"warning",title:"Conectividade instável",patient:"Carlos Mendes",bed:"Semi-intensiva · 03",device:"MON-209",detail:"Intervalo entre mensagens acima do esperado no cenário simulado.",time:"há 8 min",ack:false},
 {id:"ALT-3009",level:"warning",title:"Bateria baixa no equipamento reserva",patient:"—",bed:"Reserva",device:"MON-208",detail:"Bateria estimada em 18% · programar verificação técnica.",time:"há 14 min",ack:true},
 {id:"ALT-3001",level:"warning",title:"Dispositivo sem comunicação",patient:"José Ribeiro",bed:"UTI · 08",device:"MON-211",detail:"Nenhuma mensagem recebida há 14 minutos no cenário simulado.",time:"há 22 min",ack:true}
];
const state = {
 patients: load("mt_patients", initialPatients), devices: load("mt_devices", initialDevices),
 alerts: load("mt_alerts", initialAlerts), page:"dashboard", vital:"hr", search:"",
 integration:{ehr:true,device:true,queue:2,lastSync:"28/10/2026 19:02:18"},
 audit: load("mt_audit", [
  {time:"28/10/2026 19:02:18",event:"Sincronização EHR concluída",user:"Serviço de integração"},
  {time:"28/10/2026 18:59:42",event:"Consulta ao histórico de medições",user:"Ana Costa"},
  {time:"28/10/2026 18:55:03",event:"Alerta ALT-3021 gerado",user:"Motor de regras"},
  {time:"28/10/2026 18:50:17",event:"Sessão autenticada",user:"Ana Costa"}
 ])
};
function load(key, fallback){try{const x=localStorage.getItem(key);return x?JSON.parse(x):JSON.parse(JSON.stringify(fallback))}catch{return JSON.parse(JSON.stringify(fallback))}}
function save(){localStorage.setItem("mt_patients",JSON.stringify(state.patients));localStorage.setItem("mt_devices",JSON.stringify(state.devices));localStorage.setItem("mt_alerts",JSON.stringify(state.alerts));localStorage.setItem("mt_audit",JSON.stringify(state.audit))}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(message,type="success"){const t=document.createElement("div");t.className="toast "+type;t.textContent=message;$("#toastRegion").append(t);setTimeout(()=>t.remove(),3400)}
function logEvent(event,user="Ana Costa"){state.audit.unshift({time:new Date().toLocaleString("pt-BR"),event,user});state.audit=state.audit.slice(0,30);save()}
function fmt(n){return String(n).padStart(2,"0")}
function statusPill(status){const map={stable:["Estável","stable"],attention:["Atenção","attention"],critical:["Crítico","critical"],connected:["Conectado","stable"],warning:["Atenção","attention"],offline:["Desconectado","critical"],ack:["Confirmado","stable"]};const x=map[status]||[status,"stable"];return `<span class="pill ${x[1]}">${x[0]}</span>`}
function patientAvatar(name){return name.split(" ").map(s=>s[0]).slice(0,2).join("").toUpperCase()}
function activeAlerts(){return state.alerts.filter(a=>!a.ack)}
function updateCounters(){
 $("#metricPatients").textContent=fmt(state.patients.length);
 const connected=state.devices.filter(d=>d.status==="connected").length, warning=state.devices.filter(d=>d.status==="warning").length, offline=state.devices.filter(d=>d.status==="offline").length;
 $("#metricDevices").innerHTML=`${fmt(connected)}<span class="metric-suffix">/${state.devices.length}</span>`;
 $("#metricAlerts").textContent=fmt(activeAlerts().length);
 $("#patientNavCount").textContent=state.patients.length;$("#deviceNavCount").textContent=state.devices.length;$("#alertNavCount").textContent=activeAlerts().length;
 $("#topAlertDot").style.display=activeAlerts().length?"block":"none";
 $("#connectedCount").textContent=connected;$("#warningCount").textContent=warning;$("#offlineCount").textContent=offline;
 const pct=state.devices.length?Math.round(connected/state.devices.length*100):0;
 $("#donutPercent").textContent=pct+"%";$("#deviceDonut").style.background=`conic-gradient(#299b76 0 ${pct}%, #e8ad3e ${pct}% ${pct+warning/state.devices.length*100}%, #dce3eb ${pct+warning/state.devices.length*100}% 100%)`;
 $("#alertFooterText").textContent=`${activeAlerts().length} alerta(s) pendente(s) de confirmação`;
}
function renderDashboard(){
 updateCounters();
 const alerts=activeAlerts().slice(0,3);
 $("#dashboardAlerts").innerHTML=alerts.length?alerts.map(a=>`<div class="alert-row"><div class="alert-symbol ${a.level==="warning"?"warning":""}">${a.level==="critical"?"!":"⌁"}</div><div class="alert-info"><strong>${escapeHtml(a.title)}</strong><p>${escapeHtml(a.patient)} · ${escapeHtml(a.bed)}<br>${escapeHtml(a.detail)}</p><button class="alert-action" data-ack="${a.id}">Confirmar recebimento</button></div><span class="alert-time">${escapeHtml(a.time)}</span></div>`).join():'<div class="empty-state"><strong>Nenhum alerta pendente</strong>Todos os alertas ativos foram reconhecidos.</div>';
 $("#dashboardPatients").innerHTML=state.patients.slice(0,5).map(p=>`<tr><td><div class="patient-cell"><span class="patient-avatar">${patientAvatar(p.name)}</span><span><strong>${escapeHtml(p.name)}</strong><small>${escapeHtml(p.bed)} · ${p.id}</small></span></div></td><td class="vital-cell">${p.hr} <small>bpm</small></td><td class="vital-cell">${p.spo2}<small>%</small></td><td>${statusPill(p.status)}</td><td><button class="row-action" data-patient-detail="${p.id}" aria-label="Ver paciente">›</button></td></tr>`).join("");
 renderChart(state.vital);
}
function renderChart(vital){
 state.vital=vital;
 const conf={hr:{label:"Frequência cardíaca média",unit:"bpm",range:"Faixa ilustrativa: 60–100 bpm",value:82,vals:[75,79,76,83,80,86,81,78,85,88,82,84,80,82,79,86,81,83,82],min:50,max:130,color:"#2783d5"},spo2:{label:"Saturação média de oxigênio",unit:"%",range:"Valores ilustrativos; critérios clínicos variam",value:96,vals:[97,96,97,95,96,98,97,96,95,96,97,96,95,96,97,96,96,97,96],min:85,max:100,color:"#168c91"},temp:{label:"Temperatura média",unit:"°C",range:"Valores ilustrativos",value:36.8,vals:[36.7,36.8,36.7,36.9,36.8,36.8,36.7,36.8,36.9,36.8,36.7,36.8,36.8,36.9,36.8,36.7,36.8,36.8,36.8],min:35,max:40,color:"#8b6bc5"}}[vital];
 $("#chartLabel").textContent=conf.label;$("#chartValue").innerHTML=`${conf.value}<small> ${conf.unit}</small>`;$("#chartRange").textContent=conf.range;
 const w=700,h=190,pad=8,usableH=160;
 let grid="";for(let i=0;i<4;i++){let y=10+i*48;grid+=`<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="#edf1f5" stroke-dasharray="3 5"/>`}
 $("#chartGrid").innerHTML=grid;
 const pts=conf.vals.map((v,i)=>({x:pad+i*(w-2*pad)/(conf.vals.length-1),y:10+(conf.max-v)/(conf.max-conf.min)*usableH}));
 const path=pts.map((p,i)=>(i?"L":"M")+p.x.toFixed(1)+" "+p.y.toFixed(1)).join(" ");
 $("#chartLine").setAttribute("d",path);$("#chartLine").setAttribute("stroke",conf.color);
 $("#chartArea").setAttribute("d",path+` L ${pts[pts.length-1].x} ${h} L ${pts[0].x} ${h} Z`);
 $("#chartArea").setAttribute("fill",conf.color);$("#chartArea").setAttribute("fill-opacity",".10");
 $("#chartPoints").innerHTML=pts.filter((_,i)=>i%4===0||i===pts.length-1).map(p=>`<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="${conf.color}" stroke="#fff" stroke-width="2"/>`).join();
 $$("#vitalSegment button").forEach(b=>b.classList.toggle("selected",b.dataset.vital===vital));
}
function pageHeading(title,sub,action=""){return `<div class="page-heading"><div><div class="eyebrow">MEDITECH · HOSPITAL CENTRAL</div><h1>${title}</h1><p>${sub}</p></div>${action?`<div class="heading-actions">${action}</div>`:""}</div>`}
function renderPatients(){
 $("#pageContent").innerHTML=pageHeading("Pacientes","Cadastro e acompanhamento dos pacientes monitorados.",'<button class="btn btn-primary" id="newPatientBtn">＋ Novo paciente</button>')+`
 <section class="content-panel"><div class="toolbar"><input class="search-input" id="patientSearch" placeholder="Buscar por nome, código ou leito..." value="${escapeHtml(state.search)}"><select class="filter-select" id="patientStatusFilter"><option value="all">Todos os estados</option><option value="stable">Estável</option><option value="attention">Atenção</option><option value="critical">Crítico</option></select><button class="btn btn-secondary" id="exportPatients">⇩ Exportar CSV</button></div><div class="data-table"><table><thead><tr><th>Paciente</th><th>Identificação</th><th>Leito / Unidade</th><th>FC</th><th>SpO₂</th><th>Temperatura</th><th>Estado</th><th>Ação</th></tr></thead><tbody id="patientsTableBody"></tbody></table></div><p class="form-help" style="margin-top:12px">Dados fictícios para demonstração. Não representam pacientes reais.</p></section>`;
 $("#newPatientBtn").onclick=openNewPatient;$("#patientSearch").oninput=e=>{state.search=e.target.value;fillPatientsTable()};$("#patientStatusFilter").onchange=fillPatientsTable;$("#exportPatients").onclick=()=>exportCsv("pacientes-meditech.csv",["Código","Nome","Idade","Leito","FC","SpO2","Temperatura","Estado"],state.patients.map(p=>[p.id,p.name,p.age,p.bed,p.hr,p.spo2,p.temp,p.status]));
 fillPatientsTable();
}
function fillPatientsTable(){
 const q=($("#patientSearch")?.value||"").toLowerCase(), f=$("#patientStatusFilter")?.value||"all";
 const rows=state.patients.filter(p=>(p.name+" "+p.id+" "+p.bed).toLowerCase().includes(q)&&(f==="all"||p.status===f));
 $("#patientsTableBody").innerHTML=rows.length?rows.map(p=>`<tr><td><div class="patient-cell"><span class="patient-avatar">${patientAvatar(p.name)}</span><span><strong>${escapeHtml(p.name)}</strong><small>${p.age} anos</small></span></div></td><td>${p.id}</td><td>${escapeHtml(p.bed)}</td><td class="vital-cell">${p.hr} <small>bpm</small></td><td class="vital-cell">${p.spo2}%</td><td>${p.temp} °C</td><td>${statusPill(p.status)}</td><td><button class="inline-link" data-patient-detail="${p.id}">Detalhes</button></td></tr>`).join(""):'<tr><td colspan="8"><div class="empty-state"><strong>Nenhum paciente encontrado</strong>Altere os filtros e tente novamente.</div></td></tr>';
}
function renderMonitoring(){
 $("#pageContent").innerHTML=pageHeading("Monitoramento","Painel de sinais vitais e estado de comunicação dos pacientes.")+`
 <div class="demo-banner"><span class="demo-icon">ⓘ</span><span>Dados de sinais vitais gerados para demonstração. Os limites apresentados não são recomendações médicas.</span></div>
 <div class="detail-grid"><div class="detail-card"><span>Pacientes acompanhados</span><strong>${state.patients.length}</strong></div><div class="detail-card"><span>Alertas não confirmados</span><strong>${activeAlerts().length}</strong></div><div class="detail-card"><span>Última atualização simulada</span><strong style="font-size:15px">Agora</strong></div></div>
 <section class="content-panel"><div class="panel-heading" style="padding:0 0 15px"><div><h2>Leituras por paciente</h2><p>Valores demonstrativos recebidos dos dispositivos</p></div><span class="live-indicator"><span class="pulse-dot"></span> Simulação ativa</span></div><div class="data-table"><table><thead><tr><th>Paciente / leito</th><th>Frequência cardíaca</th><th>SpO₂</th><th>Temperatura</th><th>Dispositivo</th><th>Atualização</th><th>Estado</th></tr></thead><tbody>${state.patients.map(p=>`<tr><td><div class="table-main">${escapeHtml(p.name)}</div><div class="table-sub">${escapeHtml(p.bed)}</div></td><td><span class="table-main">${p.hr} bpm</span></td><td><span class="table-main">${p.spo2}%</span></td><td><span class="table-main">${p.temp} °C</span></td><td>${p.device}</td><td>${p.updated}</td><td>${statusPill(p.status)}</td></tr>`).join("")}</tbody></table></div></section>
 <section class="content-panel"><h2>Como interpretar esta tela</h2><p>O ambiente utiliza valores fictícios para demonstrar a atualização e a organização dos dados. Em uma implantação real, os limites de alerta, a validação clínica, a origem e o horário das medições deverão ser definidos e validados com os responsáveis técnicos.</p></section>`;
}
function renderDevices(){
 $("#pageContent").innerHTML=pageHeading("Dispositivos","Inventário, conectividade, firmware e acompanhamento técnico.",'<button class="btn btn-secondary" id="refreshDevices">↻ Atualizar estado</button>')+`
 <div class="detail-grid"><div class="detail-card"><span>Total cadastrado</span><strong>${state.devices.length}</strong></div><div class="detail-card"><span>Conectados</span><strong>${state.devices.filter(d=>d.status==="connected").length}</strong></div><div class="detail-card"><span>Exigem atenção</span><strong>${state.devices.filter(d=>d.status!=="connected").length}</strong></div></div>
 <section class="content-panel"><div class="toolbar"><input id="deviceSearch" class="search-input" placeholder="Buscar dispositivo, tipo ou paciente..."><select id="deviceFilter" class="filter-select"><option value="all">Todos os estados</option><option value="connected">Conectados</option><option value="warning">Atenção</option><option value="offline">Desconectados</option></select></div><div class="data-table"><table><thead><tr><th>Dispositivo</th><th>Tipo</th><th>Paciente / leito</th><th>Conectividade</th><th>Bateria</th><th>Firmware</th><th>Último contato</th><th>Ação</th></tr></thead><tbody id="deviceTableBody"></tbody></table></div></section>`;
 $("#refreshDevices").onclick=()=>{state.devices.forEach(d=>{if(d.status==="connected")d.last="agora"});logEvent("Estado dos dispositivos atualizado");renderDevices();toast("Estado dos dispositivos atualizado (simulação).")};
 $("#deviceSearch").oninput=fillDevices;$("#deviceFilter").onchange=fillDevices;fillDevices();
}
function fillDevices(){const q=($("#deviceSearch")?.value||"").toLowerCase(),f=$("#deviceFilter")?.value||"all";const rows=state.devices.filter(d=>(d.id+" "+d.name+" "+d.patient+" "+d.type).toLowerCase().includes(q)&&(f==="all"||d.status===f));$("#deviceTableBody").innerHTML=rows.map(d=>`<tr><td><div class="table-main">${d.id}</div><div class="table-sub">${escapeHtml(d.name)}</div></td><td>${escapeHtml(d.type)}</td><td>${escapeHtml(d.patient)}<div class="table-sub">${escapeHtml(d.bed)}</div></td><td>${statusPill(d.status)}</td><td><span style="color:${d.battery<25?"#bf7c16":"#50647a"};font-weight:700">${d.battery}%</span></td><td>${d.firmware}</td><td>${d.last}</td><td><button class="inline-link" data-device="${d.id}">Gerenciar</button></td></tr>`).join("")||'<tr><td colspan="8">Nenhum dispositivo encontrado.</td></tr>'}
function renderAlerts(){
 $("#pageContent").innerHTML=pageHeading("Alertas e ocorrências","Acompanhe, filtre e registre o reconhecimento de eventos.",'<button class="btn btn-secondary" id="exportAlerts">⇩ Exportar CSV</button>')+`
 <div class="detail-grid"><div class="detail-card"><span>Pendentes</span><strong>${activeAlerts().length}</strong></div><div class="detail-card"><span>Confirmados</span><strong>${state.alerts.filter(a=>a.ack).length}</strong></div><div class="detail-card"><span>Total de eventos</span><strong>${state.alerts.length}</strong></div></div>
 <section class="content-panel"><div class="toolbar"><input id="alertSearch" class="search-input" placeholder="Buscar alerta, paciente ou dispositivo..."><select id="alertStatus" class="filter-select"><option value="all">Todos os eventos</option><option value="pending">Pendentes</option><option value="ack">Confirmados</option></select><select id="alertLevel" class="filter-select"><option value="all">Todas as prioridades</option><option value="critical">Alta prioridade</option><option value="warning">Atenção</option></select></div><div class="data-table"><table><thead><tr><th>Evento</th><th>Prioridade</th><th>Paciente / leito</th><th>Dispositivo</th><th>Horário</th><th>Estado</th><th>Ação</th></tr></thead><tbody id="alertTableBody"></tbody></table></div><p class="form-help" style="margin-top:12px">Confirmar significa reconhecer o recebimento do alerta; não representa resolução clínica do evento.</p></section>`;
 ["alertSearch","alertStatus","alertLevel"].forEach(id=>$("#"+id).addEventListener(id==="alertSearch"?"input":"change",fillAlerts));
 $("#exportAlerts").onclick=()=>exportCsv("alertas-meditech.csv",["Código","Evento","Prioridade","Paciente","Leito","Dispositivo","Horário","Confirmado"],state.alerts.map(a=>[a.id,a.title,a.level,a.patient,a.bed,a.device,a.time,a.ack?"Sim":"Não"]));fillAlerts();
}
function fillAlerts(){const q=($("#alertSearch")?.value||"").toLowerCase(),s=$("#alertStatus")?.value||"all",l=$("#alertLevel")?.value||"all";const rows=state.alerts.filter(a=>(a.id+" "+a.title+" "+a.patient+" "+a.device).toLowerCase().includes(q)&&(s==="all"||(s==="pending"?!a.ack:a.ack))&&(l==="all"||a.level===l));$("#alertTableBody").innerHTML=rows.map(a=>`<tr><td><div class="table-main">${escapeHtml(a.title)}</div><div class="table-sub">${a.id}</div></td><td>${a.level==="critical"?'<span class="pill critical">Alta prioridade</span>':'<span class="pill attention">Atenção</span>'}</td><td>${escapeHtml(a.patient)}<div class="table-sub">${escapeHtml(a.bed)}</div></td><td>${a.device}</td><td>${a.time}</td><td>${a.ack?statusPill("ack"):'<span class="pill critical">Pendente</span>'}</td><td>${a.ack?'<span class="table-sub">Registrado</span>':`<button class="inline-link" data-ack="${a.id}">Confirmar</button>`}</td></tr>`).join("")||'<tr><td colspan="7"><div class="empty-state"><strong>Nenhum evento encontrado</strong>Não há alertas para os filtros selecionados.</div></td></tr>'}
function renderIntegration(){
 $("#pageContent").innerHTML=pageHeading("Integrações EHR","Estado dos conectores e sincronização de dados clínicos.")+`
 <div class="demo-banner"><span class="demo-icon">ⓘ</span><span>Esta tela simula uma integração. Nenhum prontuário externo está conectado e nenhuma informação clínica é transmitida.</span></div>
 <section class="content-panel"><h2>Conectores disponíveis</h2><p>Configure os conectores planejados para o ambiente MediTech.</p>
 <div class="integration-card"><div class="integration-logo">⇄</div><div class="integration-copy"><strong>Prontuário eletrônico (EHR)</strong><p>Integração conceitual via API REST / HL7 FHIR · última sincronização: ${state.integration.lastSync}</p><div style="margin-top:8px">${statusPill(state.integration.ehr?"connected":"offline")}</div></div><button class="btn btn-secondary" id="toggleEhr">${state.integration.ehr?"Desativar":"Ativar"} conector</button></div>
 <div class="integration-card"><div class="integration-logo">▣</div><div class="integration-copy"><strong>Gateway de dispositivos</strong><p>Recepção simulada de telemetria e sinais vitais dos equipamentos cadastrados.</p><div style="margin-top:8px">${statusPill(state.integration.device?"connected":"offline")}</div></div><button class="btn btn-secondary" id="toggleGateway">${state.integration.device?"Desativar":"Ativar"} gateway</button></div></section>
 <section class="content-panel"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><div><h2>Fila de sincronização</h2><p style="margin-bottom:0">Eventos ilustrativos aguardando processamento.</p></div><button class="btn btn-primary" id="syncNow">Sincronizar agora</button></div><div class="detail-grid" style="margin-top:17px;margin-bottom:0"><div class="detail-card"><span>Itens na fila</span><strong id="queueCount">${state.integration.queue}</strong></div><div class="detail-card"><span>Último resultado</span><strong style="font-size:15px" id="syncResult">Concluído</strong></div><div class="detail-card"><span>Padrão previsto</span><strong style="font-size:15px">HL7 FHIR</strong></div></div></section>
 <section class="content-panel"><h2>Controles de integração previstos</h2><p>Em uma implementação real, a integração deve incluir autenticação entre sistemas, autorização, validação de recursos, identificadores consistentes, logs de sincronização, retentativas controladas e tratamento de conflitos. A indicação de HL7 FHIR representa uma opção de arquitetura, não uma conexão ativa.</p></section>`;
 $("#toggleEhr").onclick=()=>{state.integration.ehr=!state.integration.ehr;logEvent(`Conector EHR ${state.integration.ehr?"ativado":"desativado"}`);renderIntegration();toast("Estado do conector atualizado na demonstração.")};
 $("#toggleGateway").onclick=()=>{state.integration.device=!state.integration.device;logEvent(`Gateway de dispositivos ${state.integration.device?"ativado":"desativado"}`);renderIntegration();toast("Estado do gateway atualizado na demonstração.")};
 $("#syncNow").onclick=()=>{if(!state.integration.ehr){toast("Ative o conector EHR antes de sincronizar.","error");return}state.integration.queue=0;state.integration.lastSync=new Date().toLocaleString("pt-BR");logEvent("Sincronização EHR executada (simulação)");$("#queueCount").textContent="0";$("#syncResult").textContent="Concluído";toast("Sincronização simulada concluída.")};
}
function renderSecurity(){
 $("#pageContent").innerHTML=pageHeading("Segurança e auditoria","Controle de acesso, políticas e histórico de operações.")+`
 <div class="demo-banner"><span class="demo-icon">ⓘ</span><span>Controles apresentados são demonstrativos. Esta aplicação local não implementa autenticação real nem deve armazenar dados clínicos reais.</span></div>
 <div class="security-grid"><div class="content-panel"><h2>Políticas de segurança</h2><p>Preferências ilustrativas da plataforma.</p>
 <div class="switch-row"><span>Exigir autenticação para acesso</span><label class="switch"><input type="checkbox" checked disabled><span></span></label></div>
 <div class="switch-row"><span>Controle de acesso por perfil</span><label class="switch"><input type="checkbox" checked disabled><span></span></label></div>
 <div class="switch-row"><span>Criptografia em trânsito (planejada)</span><label class="switch"><input type="checkbox" checked disabled><span></span></label></div>
 <div class="switch-row"><span>Auditoria de ações críticas</span><label class="switch"><input type="checkbox" checked id="auditToggle"><span></span></label></div>
 </div><div class="content-panel"><h2>Resumo de segurança</h2><p>Indicadores de documentação e operação.</p><div class="security-tile" style="margin-bottom:10px"><div class="tile-icon">◈</div><strong>Menor privilégio</strong><p>Conceder somente as permissões necessárias a cada função e revisar acessos periodicamente.</p></div><div class="security-tile"><div class="tile-icon">⌁</div><strong>Proteção de dados</strong><p>Dados de saúde exigem controles reforçados, finalidade definida e tratamento conforme a LGPD.</p></div></div></div>
 <section class="content-panel"><div class="panel-heading" style="padding:0 0 12px"><div><h2>Registro de auditoria</h2><p>Eventos locais registrados nesta demonstração.</p></div><button class="btn btn-secondary" id="exportAudit">⇩ Exportar logs</button></div><div id="auditList">${renderAuditRows()}</div></section>`;
 $("#exportAudit").onclick=()=>exportCsv("auditoria-meditech.csv",["Data/hora","Evento","Usuário/componente"],state.audit.map(a=>[a.time,a.event,a.user]));
 $("#auditToggle").onchange=e=>{logEvent(`Política de auditoria ${e.target.checked?"habilitada":"desabilitada"} (simulação)`);$("#auditList").innerHTML=renderAuditRows();toast("Preferência registrada na auditoria local.")};
}
function renderAuditRows(){return state.audit.map(a=>`<div class="audit-row"><span class="audit-time">${escapeHtml(a.time)}</span><span class="audit-event">${escapeHtml(a.event)}</span><span class="audit-user">${escapeHtml(a.user)}</span></div>`).join("")}
function renderPage(page){
 state.page=page;const names={dashboard:"Visão geral",patients:"Pacientes",monitoring:"Monitoramento",devices:"Dispositivos",alerts:"Alertas",integration:"Integrações EHR",security:"Segurança e auditoria"};
 $("#crumbCurrent").textContent=names[page]||"Visão geral";$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
 if(page==="dashboard"){location.reload();return}
 if(page==="patients")renderPatients();if(page==="monitoring")renderMonitoring();if(page==="devices")renderDevices();if(page==="alerts")renderAlerts();if(page==="integration")renderIntegration();if(page==="security")renderSecurity();
 window.scrollTo({top:0,behavior:"smooth"});
}
function openModal(title,body,eyebrow="MEDITECH"){ $("#modalTitle").textContent=title;$("#modalEyebrow").textContent=eyebrow;$("#modalBody").innerHTML=`<div class="modal-body">${body}</div>`;$("#modalBackdrop").hidden=false;document.body.style.overflow="hidden";$("#closeModal").focus()}
function closeModal(){$("#modalBackdrop").hidden=true;document.body.style.overflow=""}
function openNewPatient(){
 openModal("Cadastrar paciente",`<form id="patientForm"><div class="form-grid"><div class="form-field full"><label for="patientName">Nome completo *</label><input id="patientName" name="name" required minlength="3" placeholder="Ex.: Maria da Silva"></div><div class="form-field"><label for="patientAge">Idade *</label><input id="patientAge" name="age" type="number" min="0" max="120" required placeholder="Idade"></div><div class="form-field"><label for="patientBed">Leito / Unidade *</label><input id="patientBed" name="bed" required placeholder="Ex.: UTI · 09"></div><div class="form-field full"><label for="patientCondition">Situação inicial</label><select id="patientCondition" name="status"><option value="stable">Estável</option><option value="attention">Atenção</option></select></div></div><p class="form-help">Use apenas dados fictícios neste protótipo. O cadastro não cria um prontuário real.</p><div class="modal-actions"><button type="button" class="btn btn-secondary" id="cancelPatient">Cancelar</button><button class="btn btn-primary" type="submit">Salvar paciente</button></div></form>`);
 $("#cancelPatient").onclick=closeModal;$("#patientForm").onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target),name=fd.get("name").trim();const id="P-"+(Math.max(1042,...state.patients.map(p=>Number(p.id.slice(2))||0))+1);state.patients.unshift({id,name,age:Number(fd.get("age")),bed:fd.get("bed").trim(),condition:"Cadastro demonstrativo",hr:80,spo2:97,temp:36.7,status:fd.get("status"),device:"—",updated:"agora"});logEvent(`Cadastro demonstrativo de paciente ${id}`);save();closeModal();toast("Paciente cadastrado no protótipo.");renderPage("patients")};
}
function openPatientDetail(id){const p=state.patients.find(x=>x.id===id);if(!p)return;openModal(p.name,`<div class="detail-grid"><div class="detail-card"><span>Frequência cardíaca</span><strong>${p.hr} <small>bpm</small></strong></div><div class="detail-card"><span>SpO₂</span><strong>${p.spo2}<small>%</small></strong></div><div class="detail-card"><span>Temperatura</span><strong>${p.temp}<small> °C</small></strong></div></div><div class="form-grid"><div class="form-field"><label>Código</label><input value="${p.id}" readonly></div><div class="form-field"><label>Idade</label><input value="${p.age} anos" readonly></div><div class="form-field"><label>Leito / Unidade</label><input value="${escapeHtml(p.bed)}" readonly></div><div class="form-field"><label>Dispositivo</label><input value="${escapeHtml(p.device)}" readonly></div></div><p class="form-help" style="margin-top:15px">Estado: ${p.status==="stable"?"Estável":"Atenção"}. Dados ilustrativos; a interpretação clínica deve ser feita por profissional habilitado.</p><div class="modal-actions"><button class="btn btn-secondary" id="closeDetail">Fechar</button></div>`,"DETALHE DO PACIENTE");$("#closeDetail").onclick=closeModal}
function openDeviceDetail(id){const d=state.devices.find(x=>x.id===id);if(!d)return;openModal("Gerenciar dispositivo",`<div class="detail-grid"><div class="detail-card"><span>Conectividade</span><strong style="font-size:15px">${d.status==="connected"?"Ativo":d.status==="warning"?"Atenção":"Offline"}</strong></div><div class="detail-card"><span>Bateria</span><strong>${d.battery}<small>%</small></strong></div><div class="detail-card"><span>Firmware</span><strong style="font-size:15px">${d.firmware}</strong></div></div><p style="font-size:12px;color:#64778b;line-height:1.7">Identificador: <strong>${d.id}</strong><br>Tipo: ${escapeHtml(d.type)}<br>Paciente: ${escapeHtml(d.patient)}<br>Último contato: ${d.last}</p><div class="form-field"><label for="deviceStatusEdit">Estado demonstrativo</label><select id="deviceStatusEdit"><option value="connected" ${d.status==="connected"?"selected":""}>Conectado</option><option value="warning" ${d.status==="warning"?"selected":""}>Atenção</option><option value="offline" ${d.status==="offline"?"selected":""}>Desconectado</option></select></div><div class="modal-actions"><button class="btn btn-secondary" id="closeDevice">Cancelar</button><button class="btn btn-primary" id="saveDevice">Salvar estado</button></div>`,"INVENTÁRIO DE DISPOSITIVOS");$("#closeDevice").onclick=closeModal;$("#saveDevice").onclick=()=>{d.status=$("#deviceStatusEdit").value;d.last="agora";logEvent(`Estado do dispositivo ${d.id} alterado para ${d.status}`);save();closeModal();renderDevices();toast("Estado do dispositivo atualizado.")}}
function ackAlert(id){const a=state.alerts.find(x=>x.id===id);if(!a||a.ack)return;a.ack=true;a.ackBy="Ana Costa";a.ackAt=new Date().toLocaleString("pt-BR");logEvent(`Alerta ${id} reconhecido`);save();renderDashboard();if(state.page==="alerts")renderAlerts();updateCounters();toast(`Alerta ${id} reconhecido. A situação clínica ainda deve ser avaliada.`)}
function exportCsv(filename,headers,rows){const csv=[headers,...rows].map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(";")).join("\r\n");const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8;"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=filename;a.click();URL.revokeObjectURL(a.href);toast("Arquivo CSV exportado.")}
function exportReport(){const rows=[["Resumo MediTech","Valor"],["Data",new Date().toLocaleString("pt-BR")],["Pacientes",state.patients.length],["Dispositivos",state.devices.length],["Dispositivos conectados",state.devices.filter(d=>d.status==="connected").length],["Alertas pendentes",activeAlerts().length],["Observação","Dados demonstrativos; não usar para decisões clínicas."]];exportCsv("relatorio-meditech.csv",rows[0],rows.slice(1))}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-page]");if(nav){renderPage(nav.dataset.page);$("#sidebar").classList.remove("open");return}
 const go=e.target.closest("[data-goto]");if(go){renderPage(go.dataset.goto);return}
 const ack=e.target.closest("[data-ack]");if(ack){ackAlert(ack.dataset.ack);return}
 const pd=e.target.closest("[data-patient-detail]");if(pd){openPatientDetail(pd.dataset.patientDetail);return}
 const dd=e.target.closest("[data-device]");if(dd){openDeviceDetail(dd.dataset.device);return}
});
$("#vitalSegment").addEventListener("click",e=>{const b=e.target.closest("[data-vital]");if(b)renderChart(b.dataset.vital)});
$("#newPatientBtn").onclick=openNewPatient;$("#exportReport").onclick=exportReport;$("#closeModal").onclick=closeModal;$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
$("#dismissBanner").onclick=()=>$(".demo-banner").remove();$("#topAlertButton").onclick=()=>renderPage("alerts");$("#mobileMenu").onclick=()=>$("#sidebar").classList.toggle("open");$("#profileButton").onclick=()=>toast("Sessão demonstrativa: Ana Costa · Profissional de saúde.");
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
renderDashboard();
