const syllabus = [
  ["I", "1 Engenharia de Software", "1.1 Modelos de ciclo de vida de software;1.2 Metodologias de desenvolvimento de software;1.3 Arquitetura de software;1.4 Conceitos e técnicas do projeto de software;1.5 Processos e práticas de desenvolvimento de software;1.6 Processo iterativo e incremental;1.7 Práticas ágeis de desenvolvimento de software;1.8 Gerenciamento de ciclo de vida de aplicações;1.9 Desenvolvimento orientado por comportamento (BDD);1.10 Desenvolvimento guiado por testes (TDD);1.11 Integração contínua;1.12 Diagrama Entidade Relacionamento (ER);1.13 Notação BPMN;1.14 Conceitos e ferramentas de DevOps;1.15 Técnicas de Integração e Implantação Contínua de Código (CI/CD)"],
  ["I", "2 Requisitos e Experiência do Usuário", "2.1 Elicitação e Gerenciamento de Requisitos, design thinking;2.2 Histórias do usuário;2.3 Critérios de Aceitação;2.4 Lean UX;2.5 Minimum Viable Product (MVP);2.6 Prototipação;2.7 Projeto centrado no usuário de software;2.8 Storytelling;2.9 Análise de personas (papéis, perfis etc.) de usuários de software"],
  ["I", "3 Arquitetura de Aplicações", "3.1 Padrão arquitetural Model-View-Controller (MVC);3.2 Sistemas de N camadas;3.3 Microsserviço;3.4 Arquitetura orientada a eventos;3.5 DevOps e CI/CD;3.6 Refatoração e Modernização de aplicações;3.7 Práticas ágeis;3.8 Mediate APIs;3.9 Arquitetura Cloud Native;3.10 Padrões de design de software;3.11 Técnicas de componentização de software;3.12 Padrões de projeto (design patterns) e anti-patterns;3.13 Padrões de arquitetura de aplicações corporativas (Patterns of Enterprise Applications Architecture);3.14 Arquitetura de Sistemas WEB e WEB Standards (W3C);3.15 Arquitetura Orientada a Serviços (SOA);3.16 Barramento de Serviços Corporativos (ESB);3.17 Interoperabilidade entre aplicações;3.18 Conceitos básicos sobre servidores de aplicações;3.19 Conteinerização de Aplicação;3.20 Frameworks de persistência de dados;3.21 Mapeamento objeto-relacional;3.22 Serviços de mensageria;3.23 Padrões: SOAP, REST, XML, XSLT, UDDI, WSDL, JSON, RMI, XML-HttpRequest;3.24 Soluções de busca de dados não estruturados;3.25 Streaming de Dados;3.26 Arquitetura Publish-Subscribe"],
  ["I", "4 Linguagens de Programação", "4.1 Características estruturais das linguagens de programação;4.2 Orientação a objetos;4.3 Coleções;4.4 Tipos genéricos;4.5 Threads;4.6 Escalonamento;4.7 Primitivas de sincronização e deadlocks;4.8 Garbage collector;4.9 Tratamento de exceções;4.10 Anotações;4.11 Técnicas de profiling;4.12 Linguagens de desenvolvimento de interfaces ricas (HTML 5, CSS 3);4.13 JavaScript;4.14 Python (versão 3.7 ou superior);4.15 .Net Core (versão 5 ou superior)"],
  ["II", "1 Qualidade de Software", "1.1 Garantia da qualidade de software;1.2 Gerência de configuração de software (GIT);1.3 Testes de software (unitário, integração, funcional, aceitação, desempenho, carga, vulnerabilidade);1.4 Técnicas para aplicação de testes de software (caixa-branca, caixa-preta, regressão e não funcionais);1.5 Ferramentas para automatização de testes; Técnicas de refatoração de software;1.6 Tratamento do débito técnico;1.7 Métricas de qualidade de código;1.8 Code Smell;1.9 Auditoria de Sistemas"],
  ["II", "2 Estrutura de Dados e Algoritmos", "2.1 Tipos básicos de dados;2.2 Tipos abstratos de dados (lista, fila, pilha, árvore, heap);2.3 Sub-rotinas: chamadas por endereço, referência e valor;2.4 Algoritmos para pesquisa e ordenação;2.5 Algoritmos para determinação de caminho mínimo;2.6 Listas lineares e suas generalizações: listas ordenadas, listas encadeadas, pilhas e filas; Vetores e matrizes;2.7 Árvores e suas generalizações: árvores binárias, árvores de busca, árvores balanceadas (AVL), árvores B e B+;2.8 Complexidade de algoritmos;2.9 Programação recursiva"],
  ["II", "3 Arquitetura de Dados", "3.1 Modelagem de dados (conceitual, lógica e física);3.2 Criação e alteração dos modelos lógico e físico de dados;3.3 Abordagem relacional;3.4 Normalização das estruturas de dados;3.5 Integridade referencial;3.6 Metadados;3.7 Modelagem dimensional;3.8 Avaliação de modelos de dados;3.9 Técnicas de engenharia reversa para criação e atualização de modelos de dados;3.10 Linguagem de consulta estruturada (SQL);3.11 Linguagem de definição de dados (DDL);3.12 Linguagem de manipulação de dados (DML);3.13 Sistema Gerenciador de Banco de Dados (SGBD);3.14 Propriedades de banco de dados: atomicidade, consistência, isolamento e durabilidade;3.15 Independência de dados;3.16 Transações de bancos de dados;3.17 Melhoria de performance de banco de dados;3.18 Bancos de dados NoSQL;3.19 Integração dos dados (ETL, Transferência de Arquivos e Integração via Base de Dados);3.20 Banco de dados em memória;3.21 Qualidade de dados e gestão de dados mestres e de referência;3.22 Data Lakes e Soluções para Big Data;3.23 Diferenciação entre bancos relacionais, multidimensionais, documentos e grafos"],
  ["II", "4 Computação em Nuvem", "4.1 Conceitos de computação em nuvem: benefícios, alta disponibilidade, escalabilidade, elasticidade, agilidade, recuperação de desastres;4.2 Componentes centrais da arquitetura em nuvem: distribuição geográfica, regiões, zonas de disponibilidade, subscrições, grupos de gestão, recursos;4.3 Características gerais de identidade, privacidade, conformidade e segurança na nuvem;4.4 Gestão de custos na nuvem: modelos de faturamento, gerenciamento de subscrições e contas, definição de preço;4.5 IoT;4.6 Infrastructure as Code (IaC) e Automação"],
  ["III", "1 Gerenciamento de Produtos de Software", "1.1 Gerenciamento de produtos com métodos ágeis: Scrum e Kanban;1.2 Modelos e técnicas de gestão de portfólio (SAFe): características, objetivos, aplicabilidade e benefícios"],
  ["III", "2 Análise de Dados e Informações", "2.1 Dado, informação, conhecimento e inteligência;2.2 Conceitos, fundamentos, características, técnicas e métodos de business intelligence (BI);2.3 Mapeamento de fontes de dados;2.4 Dados estruturados e dados não estruturados;2.5 Conceitos de OLAP e suas operações;2.6 Conceitos de data warehouse;2.7 Técnicas de modelagem e otimização de bases de dados multidimensionais;2.8 Construção de relatórios e dashboards interativos em ferramentas de BI;2.9 Manipulação de dados em planilhas;2.10 Geração de insights a partir de relatórios e dashboards;2.11 BI como suporte a processos de tomada decisão"],
  ["III", "3 Infraestrutura Computacional e Redes", "3.1 Conceitos básicos de processamento paralelo e distribuído;3.2 High Performance Computing (HPC);3.3 Virtualização (computação, armazenamento, rede);3.4 Conceitos básicos de gerenciamento de filas;3.5 Gerenciamento de processos;3.6 Protocolos de rede: TCP/IP, HTTP, HTTPS, FTP, SMTP, LDAP, SSL, SAML 2.0, OAuth"],
  ["III", "4 Segurança da Informação", "4.1 Segurança física e lógica;4.2 Operação de segurança (Firewall, Proxy, IPS/IDS, DLP, CASB, SIEM, Antivírus, EDR, WAF, Gestão de vulnerabilidades, Monitoração, Backup);4.3 Softwares maliciosos (ransomware, vírus, worms, spywares, rootkit etc.);4.4 Ataques (DDoS, SQL Injection, XSS, CSRF, Path Traversal etc.);4.5 Técnicas de desenvolvimento seguro, SAST/DAST/IAST;4.6 VPN;4.7 MDM;4.8 SSO;4.9 MFA;4.10 Gestão de Identidade e acesso (autenticação, autorização e auditoria), RBAC e ABAC;4.11 Conceitos gerais: Gerenciamento de resposta a incidente (NIST SP 800-61);4.12 Threat intel, threat hunting;4.13 Testes de penetração;4.14 Modelagem de ameaças (STRIDE etc.);4.15 Conhecimento das Táticas do framework Mitre ATT&CK;4.16 Gestão de riscos (ISO 31000), Gestão de Continuidade de Negócios (ISO 22301) e Lei Sarbanes-Oxley;4.17 Políticas de Segurança de Informação;4.18 Classificação de informações;4.19 Norma ISO 27002, Criptografia, certificação digital e assinatura digital;4.20 Conceitos de segurança em nuvem;4.21 Segurança em IoT"],
  ["III", "5 Governança de TI", "5.1 Modelos de governança de Tecnologia da Informação: características, objetivos e benefícios;5.2 Administração de serviços de Tecnologia da Informação;5.3 Análise de viabilidade técnica e econômica de soluções de Tecnologia da Informação;5.4 Metodologia de gestão e governança de dados;5.5 Sistemas Integrados de Gestão (ERP);5.6 ITIL v4;5.7 Governança de dados utilizando metodologia do DAMA-DMBoK (Data Management Body of Knowledge)"]
];
let db, topics = [], activeId = null, currentView = "board", toastTimer;
const expandedGroups = new Set();
const $ = id => document.getElementById(id);
const statusNames = { todo: "A fazer", doing: "Em andamento", review: "Revisar", done: "Concluído" };
const columns = [
  ["todo", "A fazer", "#9aa3b2"],
  ["doing", "Em andamento", "#3979d8"],
  ["review", "Revisar", "#d88b37"],
  ["done", "Concluído", "#239a70"]
];
const seed = syllabus.flatMap(([block, section, items]) => items.split(";").map(label => ({ block, section, label: label.trim(), reading: 0, lessons_done: 0, lessons_total: 0, questions: 0, notes: "", status: "todo" })));

async function init() {
  const SQL = await initSqlJs({ locateFile: f => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${f}` });
  const saved = await idbGet("petrobras-sqlite");
  db = saved ? new SQL.Database(new Uint8Array(saved)) : new SQL.Database();
  db.run(`CREATE TABLE IF NOT EXISTS topics(id INTEGER PRIMARY KEY AUTOINCREMENT,block TEXT,section TEXT,label TEXT,reading INTEGER DEFAULT 0,lessons_done INTEGER DEFAULT 0,lessons_total INTEGER DEFAULT 0,questions INTEGER DEFAULT 0,notes TEXT DEFAULT '',status TEXT DEFAULT 'todo')`);
  
  // Migração única: move itens que estavam em 'doing' de volta para 'todo'
  if (!localStorage.getItem("petrobras_migrated_todo_v1")) {
    db.run("UPDATE topics SET status='todo' WHERE status='doing'");
    localStorage.setItem("petrobras_migrated_todo_v1", "1");
  }

  const count = db.exec("SELECT COUNT(*) FROM topics")[0].values[0][0];
  if (!count) {
    db.run("BEGIN");
    const s = db.prepare("INSERT INTO topics(block,section,label,reading,lessons_done,lessons_total,questions,notes,status) VALUES(?,?,?,?,?,?,?,?,?)");
    seed.forEach(t => s.run([t.block, t.section, t.label, 0, 0, 0, 0, "", "todo"]));
    s.free();
    db.run("COMMIT");
  }
  await persist();
  await refresh();
}

function idbGet(key) {
  return new Promise(resolve => {
    const r = indexedDB.open("petrobras-kanban", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("db");
    r.onsuccess = () => {
      const q = r.result.transaction("db").objectStore("db").get(key);
      q.onsuccess = () => resolve(q.result || null);
      q.onerror = () => resolve(null);
    };
    r.onerror = () => resolve(null);
  });
}

function idbSet(key, val) {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open("petrobras-kanban", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("db");
    r.onsuccess = () => {
      const tx = r.result.transaction("db", "readwrite");
      tx.objectStore("db").put(val, key);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    };
    r.onerror = () => reject(r.error);
  });
}

async function persist() {
  await idbSet("petrobras-sqlite", db.export());
}

function loadTopics() {
  const r = db.exec("SELECT * FROM topics ORDER BY block,section,label");
  if (!r.length) return [];
  const cols = r[0].columns;
  return r[0].values.map(v => Object.fromEntries(cols.map((c, i) => [c, v[i]])));
}

function score(t) {
  const q = Math.min(500, Math.max(0, t.questions)) / 500 * 40;
  const l = Math.min(100, Math.max(0, t.reading)) / 100 * 30;
  const a = t.lessons_total > 0 ? Math.min(1, t.lessons_done / t.lessons_total) * 30 : 0;
  return Math.round(q + l + a);
}

function macroDone(t) {
  return t.reading >= 100 && t.lessons_total > 0 && t.lessons_done >= t.lessons_total && t.questions >= 50;
}

function progress(t) {
  return Math.round((t.reading + (t.lessons_total ? Math.min(100, t.lessons_done / t.lessons_total * 100) : 0) + Math.min(100, t.questions / 500 * 100)) / 3);
}

async function refresh() {
  topics = loadTopics();
  render();
  await persist();
}

function renderTodoGrouped(arr, isSearching) {
  if (!arr.length) return `<div class="empty-column">Nenhum assunto nesta etapa</div>`;
  const groups = [];
  const map = new Map();
  arr.forEach(t => {
    const key = `${t.block}::${t.section}`;
    if (!map.has(key)) {
      const g = { key, block: t.block, section: t.section, items: [] };
      map.set(key, g);
      groups.push(g);
    }
    map.get(key).items.push(t);
  });

  return groups.map(g => {
    const isOpen = isSearching || expandedGroups.has(g.key);
    return `
      <details class="todo-group" data-group="${esc(g.key)}" ${isOpen ? "open" : ""}>
        <summary class="todo-group-summary">
          <div class="todo-group-info">
            <span class="block-tag">BLOCO ${esc(g.block)}</span>
            <strong class="todo-group-title">${esc(g.section)}</strong>
          </div>
          <div class="todo-group-right">
            <span class="todo-group-count">${g.items.length}</span>
            <span class="todo-chevron">▾</span>
          </div>
        </summary>
        <div class="todo-group-body">
          ${g.items.map(card).join("")}
        </div>
      </details>
    `;
  }).join("");
}

function render() {
  const completed = topics.filter(macroDone);
  const totalQ = topics.reduce((a, t) => a + t.questions, 0);
  const avg = topics.length ? Math.round(topics.reduce((a, t) => a + progress(t), 0) / topics.length) : 0;
  $("completed-count").textContent = completed.length;
  $("overall-pct").textContent = avg + "%";
  $("overall-bar").style.width = avg + "%";
  $("total-questions").textContent = totalQ.toLocaleString("pt-BR");
  $("total-points").textContent = topics.reduce((a, t) => a + score(t), 0).toLocaleString("pt-BR");
  $("stat-total").textContent = topics.length;
  $("stat-progress").textContent = topics.filter(t => t.status === "doing").length;
  $("stat-done").textContent = completed.length;
  $("stat-remaining").textContent = topics.reduce((a, t) => a + Math.max(0, 500 - t.questions), 0).toLocaleString("pt-BR");

  const search = normalizeSearch($("search").value);
  const block = $("block-filter").value;
  const filtered = topics.filter(t => (block === "all" || t.block === block) && (!search || normalizeSearch(`${t.label} ${t.section} ${t.block}`).includes(search)));
  $("clear-search").classList.toggle("visible", !!search);

  $("board").innerHTML = columns.map(([key, title, color]) => {
    const arr = filtered.filter(t => t.status === key);
    const content = key === "todo"
      ? renderTodoGrouped(arr, !!search)
      : (arr.length ? arr.map(card).join("") : `<div class="empty-column">Nenhum assunto nesta etapa</div>`);
    return `<div class="kanban-column" data-status="${key}"><div class="column-head"><div class="column-name"><i class="dot" style="background:${color}"></i>${title}</div><span class="column-count">${arr.length}</span></div><div class="column-cards">${content}</div></div>`;
  }).join("");

  document.querySelectorAll(".todo-group").forEach(det => {
    det.addEventListener("toggle", () => {
      if (search) return;
      if (det.open) expandedGroups.add(det.dataset.group);
      else expandedGroups.delete(det.dataset.group);
    });
  });

  document.querySelectorAll(".topic-card").forEach(el => {
    el.addEventListener("click", () => openTopic(+el.dataset.id));
    el.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", el.dataset.id);
      e.dataTransfer.effectAllowed = "move";
      el.classList.add("dragging");
    });
    el.addEventListener("dragend", () => el.classList.remove("dragging"));
  });

  document.querySelectorAll(".kanban-column").forEach(col => {
    col.addEventListener("dragover", e => {
      e.preventDefault();
      col.classList.add("drag-over");
    });
    col.addEventListener("dragleave", () => col.classList.remove("drag-over"));
    col.addEventListener("drop", async e => {
      e.preventDefault();
      col.classList.remove("drag-over");
      const id = Number(e.dataTransfer.getData("text/plain"));
      const status = col.dataset.status;
      const t = topics.find(x => x.id === id);
      if (!t || t.status === status) return;
      db.run("UPDATE topics SET status=? WHERE id=?", [status, id]);
      await refresh();
      toast("Assunto movido para " + statusNames[status] + ".");
    });
  });

  const list = $("completed-view");
  list.innerHTML = completed.length ? completed.map(t => `<div class="completed-item"><div><strong>${esc(t.label)}</strong><small>${esc(t.section)} · Bloco ${esc(t.block)} · ${t.questions} questões</small></div><strong>${score(t)} pts</strong></div>`).join("") : `<div class="empty-column">Os assuntos que concluírem leitura, aulas e pelo menos 50 questões aparecerão aqui.</div>`;

  const groups = [...new Set(filtered.map(t => t.section))];
  $("topics-view").innerHTML = groups.length ? groups.map(section => `<div class="topic-group"><div class="topic-group-head"><strong>${esc(section)}</strong><span>${filtered.filter(t => t.section === section).length} assuntos</span></div><div class="topic-bubbles">${filtered.filter(t => t.section === section).map(t => `<button class="topic-bubble status-${esc(t.status)}" data-id="${t.id}" title="${esc(t.label)} · ${esc(statusNames[t.status])}"><span class="bubble-block">${esc(t.block)}</span>${esc(t.label)}<small>${progress(t)}% · ${score(t)} pts</small></button>`).join("")}</div></div>`).join("") : `<div class="empty-column">Nenhum assunto encontrado com esses filtros.</div>`;

  document.querySelectorAll(".topic-bubble").forEach(el => el.addEventListener("click", () => openTopic(+el.dataset.id)));
  $("board").classList.toggle("hidden", currentView !== "board");
  list.classList.toggle("hidden", currentView !== "completed");
  $("topics-view").classList.toggle("hidden", currentView !== "topics");
  document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === currentView));
  $("page-title").textContent = currentView === "board" ? "Quadro de estudos" : currentView === "completed" ? "Assuntos concluídos" : "Mapa de assuntos";
  $("board-caption").textContent = currentView === "completed" ? "Etapas macro concluídas" : currentView === "topics" ? "Mapa visual dos assuntos" : "Todos os assuntos";
  $("board-subtitle").textContent = currentView === "completed" ? "Assuntos que cumpriram leitura, todas as aulas e 50 questões." : currentView === "topics" ? "Assuntos em formato de balões. Clique em um balão para abrir seu acompanhamento." : "Clique nos tópicos em 'A fazer' para expandir os subitens ou arraste os cartões entre colunas.";
}

function normalizeSearch(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").trim().replace(/\s+/g, " ");
}

function card(t) {
  const p = progress(t);
  return `<article class="topic-card" data-id="${t.id}" draggable="true"><div class="topic-meta"><span class="block-tag">BLOCO ${t.block}</span><span class="topic-code">${esc(t.section.split(" ")[0])}</span></div><h3>${esc(t.label)}</h3><div class="card-progress"><span>Progresso das atividades</span><b>${p}%</b></div><div class="mini-track"><i style="width:${p}%"></i></div><div class="card-bottom"><span>◎ ${t.questions} / 500 questões</span><span class="card-points">${score(t)} pts</span></div></article>`;
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function openTopic(id) {
  const t = topics.find(x => x.id === id);
  if (!t) return;
  activeId = id;
  $("modal-kicker").textContent = `BLOCO ${t.block} · ${t.section}`;
  $("modal-title").textContent = t.label;
  $("modal-description").textContent = t.section;
  $("reading").value = t.reading;
  $("lessons-done").value = t.lessons_done;
  $("lessons-total").value = t.lessons_total;
  $("questions").value = t.questions;
  $("topic-notes").value = t.notes;
  if ($("topic-status")) $("topic-status").value = t.status;
  updateModal();
  $("topic-dialog").showModal();
}

function updateModal() {
  const reading = +$("reading").value || 0;
  const done = +$("lessons-done").value || 0;
  const total = +$("lessons-total").value || 0;
  const q = +$("questions").value || 0;
  const s = score({ reading, lessons_done: done, lessons_total: total, questions: q });
  $("reading-label").textContent = reading + "%";
  $("lessons-label").textContent = done;
  $("questions-label").textContent = q;
  $("modal-score").textContent = s;
  $("modal-score-ring").textContent = s + "%";
  $("score-ring").style.background = `conic-gradient(#6958d8 ${s * 3.6}deg,#e6e2fb 0deg)`;
  $("question-bar").style.width = Math.min(100, q / 5) + "%";
}

async function saveTopic() {
  const currentTopic = topics.find(x => x.id === activeId);
  const statusVal = $("topic-status") ? $("topic-status").value : (currentTopic ? currentTopic.status : "todo");
  const vals = [+$("reading").value, +$("lessons-done").value, +$("lessons-total").value, Math.max(0, +$("questions").value), $("topic-notes").value, statusVal];
  if (vals[1] > vals[2] && vals[2] > 0) {
    toast("Aulas assistidas não pode superar o total de aulas.");
    return;
  }
  db.run("UPDATE topics SET reading=?,lessons_done=?,lessons_total=?,questions=?,notes=?,status=? WHERE id=?", [...vals, activeId]);
  $("topic-dialog").close();
  await refresh();
  toast("Assunto atualizado.");
}

function toast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function downloadDb() {
  const blob = new Blob([db.export()], { type: "application/x-sqlite3" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "petrobras-estudos.sqlite";
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Backup SQLite exportado.");
}

async function importDb(file) {
  if (!file) return;
  try {
    const SQL = await initSqlJs({ locateFile: f => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${f}` });
    const bytes = new Uint8Array(await file.arrayBuffer());
    const candidate = new SQL.Database(bytes);
    candidate.exec("SELECT id,block,section,label FROM topics LIMIT 1");
    db.close();
    db = candidate;
    await persist();
    await refresh();
    toast("Banco SQLite importado.");
  } catch (e) {
    toast("Não foi possível importar: arquivo SQLite inválido.");
  }
}

function createTopic() {
  const title = $("new-title").value.trim();
  const block = $("new-block").value;
  const section = $("new-section").value.trim() || "Assuntos adicionais";
  if (!title) {
    toast("Informe o nome do assunto.");
    return;
  }
  db.run("INSERT INTO topics(block,section,label,status) VALUES(?,?,?,'todo')", [block, section, title]);
  $("new-dialog").close();
  $("new-title").value = "";
  $("new-section").value = "";
  refresh();
  toast("Novo assunto adicionado.");
}

function deleteTopic() {
  if (!confirm("Excluir este assunto e todo o seu acompanhamento?")) return;
  db.run("DELETE FROM topics WHERE id=?", [activeId]);
  $("topic-dialog").close();
  refresh();
  toast("Assunto excluído.");
}

document.querySelectorAll(".nav-item").forEach(b => b.addEventListener("click", () => {
  currentView = b.dataset.view;
  document.querySelectorAll(".nav-item").forEach(x => x.classList.toggle("active", x === b));
  render();
  $("sidebar").classList.remove("open");
}));

$("search").addEventListener("input", render);
$("clear-search").addEventListener("click", () => {
  $("search").value = "";
  render();
  $("search").focus();
});
$("block-filter").addEventListener("change", render);
["reading", "lessons-done", "lessons-total", "questions"].forEach(id => $(id).addEventListener("input", updateModal));
$("save-topic").addEventListener("click", saveTopic);
$("cancel-modal").addEventListener("click", () => $("topic-dialog").close());
$("delete-topic").addEventListener("click", deleteTopic);
$("add-btn").addEventListener("click", () => $("new-dialog").showModal());
$("cancel-new").addEventListener("click", () => $("new-dialog").close());
$("create-topic").addEventListener("click", createTopic);
$("export-btn").addEventListener("click", downloadDb);
$("import-file").addEventListener("change", e => importDb(e.target.files[0]));
$("mobile-menu").addEventListener("click", () => $("sidebar").classList.toggle("open"));
$("reset-btn").addEventListener("click", async () => {
  if (!confirm("Isso apagará seu progresso atual e restaurará o edital original. Continuar?")) return;
  db.run("DELETE FROM topics");
  const s = db.prepare("INSERT INTO topics(block,section,label,status) VALUES(?,?,?,'todo')");
  seed.forEach(t => s.run([t.block, t.section, t.label]));
  s.free();
  await refresh();
  toast("Edital restaurado.");
});

init().catch(e => {
  document.body.innerHTML = '<div style="padding:40px;font-family:sans-serif">Não foi possível iniciar o SQLite. Verifique sua conexão com a internet e recarregue a página.</div>';
  console.error(e);
});