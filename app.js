document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "itinerario_ti_plan_v2";
  const STUDENT_NAME_KEY = "itinerario_ti_student_name";

  const state = {
    activeAreaId: ITINERARIO_TI[0].id,
    viewMode: "area",
    searchQuery: "",
    levelFilter: "all",
    selectedCourseIds: new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")),
    studentName: localStorage.getItem(STUDENT_NAME_KEY) || ""
  };

  // DOM
  const tabsContainer = document.getElementById("tabs-container");
  const areaBanner = document.getElementById("area-banner");
  const tracksContainer = document.getElementById("tracks-container");
  const globalStats = document.getElementById("global-stats");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const levelFilter = document.getElementById("level-filter");
  const btnViewArea = document.getElementById("btn-view-area");
  const btnViewAll = document.getElementById("btn-view-all");

  // Planner DOM
  const plannerFab = document.getElementById("planner-fab");
  const fabCount = document.getElementById("fab-count");
  const plannerDrawer = document.getElementById("planner-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const closeDrawerBtn = document.getElementById("close-drawer");
  const studentNameInput = document.getElementById("student-name-input");
  const plannerList = document.getElementById("planner-list");
  const planTotalCourses = document.getElementById("plan-total-courses");
  const planTotalHours = document.getElementById("plan-total-hours");
  const btnClearPlan = document.getElementById("btn-clear-plan");
  const btnExportPlan = document.getElementById("btn-export-plan");
  const btnPdfPlan = document.getElementById("btn-pdf-plan");
  const printArea = document.getElementById("print-area");

  studentNameInput.value = state.studentName;

  // Mapa indexado com metadados de sequência para ordenar o Plano de Estudos
  const allCoursesMap = new Map();
  let globalSortIndex = 0;

  ITINERARIO_TI.forEach(area => {
    area.trilhas.forEach(trilha => {
      const isFlex = trilha.tipo === "flexivel";
      trilha.etapas.forEach((etapa, eIdx) => {
        etapa.cursos.forEach(curso => {
          globalSortIndex += 1;
          allCoursesMap.set(curso.id, {
            ...curso,
            areaNome: area.aba,
            trilhaNome: trilha.nome,
            isFlexible: isFlex,
            stepLabel: isFlex
              ? `Módulo Flexível (${etapa.etiqueta || "Livre"})`
              : `${etapa.ordem || eIdx + 1}º Passo`,
            sortOrder: globalSortIndex
          });
        });
      });
    });
  });

  const categoryMeta = {
    livre: { label: "Curso Livre", className: "badge-livre" },
    formacao: { label: "Formação", className: "badge-formacao" },
    tecnico: { label: "Curso Técnico", className: "badge-tecnico" },
    certificacao: { label: "Certificação", className: "badge-certificacao" }
  };

  function savePlan() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.selectedCourseIds]));
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function renderGlobalStats() {
    globalStats.innerHTML = `
      <div class="stat-pill">
        <strong>${ITINERARIO_TI.length}</strong>
        <span>Áreas de TI</span>
      </div>
      <div class="stat-pill">
        <strong>${allCoursesMap.size}</strong>
        <span>Cursos Mapeados</span>
      </div>
    `;
  }

  function countAreaCourses(area) {
    let count = 0;
    area.trilhas.forEach(t => t.etapas.forEach(e => (count += e.cursos.length)));
    return count;
  }

  function renderTabs() {
    tabsContainer.innerHTML = ITINERARIO_TI.map(area => {
      const isActive = state.viewMode === "area" && area.id === state.activeAreaId;
      const count = countAreaCourses(area);
      return `
        <button
          class="tab-btn ${isActive ? "active" : ""}"
          role="tab"
          aria-selected="${isActive}"
          data-area-id="${area.id}"
        >
          <span>${area.aba}</span>
          <span class="tab-count">${count}</span>
        </button>
      `;
    }).join("");

    tabsContainer.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeAreaId = btn.dataset.areaId;
        state.viewMode = "area";
        updateViewToggleButtons();
        renderAll();
      });
    });
  }

  function updateViewToggleButtons() {
    btnViewArea.classList.toggle("active", state.viewMode === "area");
    btnViewAll.classList.toggle("active", state.viewMode === "all");
  }

  function filterCourse(curso) {
    const matchesLevel = state.levelFilter === "all" || curso.categoria === state.levelFilter;
    if (!matchesLevel) return false;

    if (!state.searchQuery.trim()) return true;
    const q = state.searchQuery.toLowerCase();
    const haystack = [
      curso.nome,
      curso.alternativa || "",
      curso.nota || "",
      `${curso.horas}h`
    ].join(" ").toLowerCase();

    return haystack.includes(q);
  }

  function renderBanner(areasToShow) {
    if (state.viewMode === "all") {
      areaBanner.innerHTML = `
        <div>
          <span class="area-tag">Visão Geral • Todas as Abas</span>
          <h2>Catálogo Completo de Itinerários Formativos de TI</h2>
          <p class="area-profile">Visualizando todas as trilhas sequenciais e módulos flexíveis das 7 áreas de Tecnologia da Informação.</p>
        </div>
        <div class="area-meta">
          <div class="meta-box">
            <strong>7</strong>
            <span>Abas / Áreas</span>
          </div>
          <div class="meta-box">
            <strong>${allCoursesMap.size}</strong>
            <span>Opções de Cursos</span>
          </div>
        </div>
      `;
      return;
    }

    const area = areasToShow[0];
    const totalCursos = countAreaCourses(area);
    areaBanner.innerHTML = `
      <div>
        <span class="area-tag">${area.trilhaNumero} • Aba "${area.aba}"</span>
        <h2>${area.titulo}</h2>
        <p class="area-profile">${area.perfil}</p>
      </div>
      <div class="area-meta">
        <div class="meta-box">
          <strong>${area.trilhas.length}</strong>
          <span>Trilhas</span>
        </div>
        <div class="meta-box">
          <strong>${totalCursos}</strong>
          <span>Cursos</span>
        </div>
      </div>
    `;
  }

  function renderCourseCard(curso, flexTag = "") {
    const isSelected = state.selectedCourseIds.has(curso.id);
    const cat = categoryMeta[curso.categoria] || categoryMeta.livre;

    return `
      <article
        class="course-item ${isSelected ? "selected" : ""}"
        data-course-id="${curso.id}"
        tabindex="0"
        role="button"
        aria-pressed="${isSelected}"
        title="Clique para adicionar ou remover do seu plano de estudos"
      >
        <div>
          ${flexTag ? `<span class="flex-tag-pill">${flexTag}</span>` : ""}
          <div class="course-top">
            <span class="badge ${cat.className}">${cat.label}</span>
            <span class="course-check" aria-hidden="true">✓</span>
          </div>
          <h4 class="course-title" style="margin-top: 0.55rem;">${curso.nome}</h4>
          ${curso.alternativa ? `<p class="course-alt" style="margin-top: 0.5rem;">${curso.alternativa}</p>` : ""}
          ${curso.nota ? `<p class="course-note" style="margin-top: 0.45rem;">ℹ ${curso.nota}</p>` : ""}
        </div>
        <div class="course-footer">
          <span>Carga horária</span>
          <span class="course-hours">${curso.horas} horas</span>
        </div>
      </article>
    `;
  }

  function renderTracks() {
    const areasToShow =
      state.viewMode === "all"
        ? ITINERARIO_TI
        : ITINERARIO_TI.filter(a => a.id === state.activeAreaId);

    renderBanner(areasToShow);

    let html = "";
    let totalRenderedCourses = 0;

    areasToShow.forEach(area => {
      let areaHtml = "";

      area.trilhas.forEach(trilha => {
        const filteredEtapas = trilha.etapas
          .map(etapa => ({
            ...etapa,
            cursos: etapa.cursos.filter(filterCourse)
          }))
          .filter(etapa => etapa.cursos.length > 0);

        if (filteredEtapas.length === 0) return;

        filteredEtapas.forEach(e => (totalRenderedCourses += e.cursos.length));

        const isFlexible = trilha.tipo === "flexivel";

        if (isFlexible) {
          const cardsHtml = filteredEtapas
            .flatMap(etapa =>
              etapa.cursos.map(curso => renderCourseCard(curso, etapa.etiqueta || "Escolha Livre"))
            )
            .join("");

          areaHtml += `
            <section class="track-card is-flexible">
              <div class="track-header">
                <div>
                  <div class="track-title-wrap">
                    <span class="track-mode-badge mode-flex">✦ Independe da Ordem</span>
                    <h3>${trilha.nome}</h3>
                  </div>
                  <p class="track-desc">${trilha.descricao}</p>
                </div>
              </div>
              <div class="track-rule-banner">
                <strong>Como cursar:</strong> ${trilha.regra}
              </div>
              <div class="flexible-grid">
                ${cardsHtml}
              </div>
            </section>
          `;
        } else {
          const etapasHtml = filteredEtapas
            .map((etapa, eIdx) => {
              const stepNum = etapa.ordem || eIdx + 1;
              const arrow =
                eIdx < filteredEtapas.length - 1
                  ? `<div class="flow-arrow" aria-hidden="true">➔<span>Depois</span></div>`
                  : "";

              return `
                <div class="step-column">
                  <div class="step-header-box">
                    <div class="step-order-tag">
                      <span class="step-circle">${stepNum}</span>
                      <span>${etapa.tituloPasso || `${stepNum}º Passo`}</span>
                    </div>
                    ${etapa.subtitulo ? `<span class="step-subtitle">${etapa.subtitulo}</span>` : ""}
                  </div>
                  ${etapa.cursos.map(c => renderCourseCard(c)).join("")}
                </div>
                ${arrow}
              `;
            })
            .join("");

          areaHtml += `
            <section class="track-card">
              <div class="track-header">
                <div>
                  <div class="track-title-wrap">
                    <span class="track-mode-badge mode-seq">➔ Trilha Sequencial</span>
                    <h3>${trilha.nome}</h3>
                  </div>
                  <p class="track-desc">${trilha.descricao}</p>
                </div>
              </div>
              <div class="track-rule-banner">
                <strong>Ordem sugerida:</strong> ${trilha.regra}
              </div>
              <div class="steps-flow">
                ${etapasHtml}
              </div>
            </section>
          `;
        }
      });

      if (areaHtml && area.migracoes && area.migracoes.length > 0 && state.viewMode === "area") {
        areaHtml += `
          <div class="migration-box">
            <div>
              <strong>🔄 Migrar para Temas Específicos:</strong>
              <p style="font-size: 0.82rem; color: var(--text-secondary);">Você pode conectar esta trilha com outras áreas de TI:</p>
            </div>
            <div class="migration-links">
              ${area.migracoes
                .map(
                  m => `<button class="migration-btn" data-target-area="${m.destinoAbaId}">${m.label}</button>`
                )
                .join("")}
            </div>
          </div>
        `;
      }

      if (areaHtml) {
        if (state.viewMode === "all") {
          html += `<h2 class="area-group-title">${area.trilhaNumero} — ${area.aba}: ${area.titulo}</h2>`;
        }
        html += areaHtml;
      }
    });

    if (totalRenderedCourses === 0) {
      tracksContainer.innerHTML = `
        <div class="empty-results">
          <h3>Nenhum curso encontrado para "${escapeHtml(state.searchQuery)}"</h3>
          <p style="color: var(--text-muted); margin-top: 0.4rem;">Tente buscar por outro termo ou altere para "Todas as Áreas".</p>
        </div>
      `;
      return;
    }

    tracksContainer.innerHTML = html;

    tracksContainer.querySelectorAll(".course-item").forEach(card => {
      const toggleCourse = () => {
        const id = card.dataset.courseId;
        if (state.selectedCourseIds.has(id)) {
          state.selectedCourseIds.delete(id);
        } else {
          state.selectedCourseIds.add(id);
        }
        savePlan();
        renderTracks();
        renderPlanner();
      };

      card.addEventListener("click", toggleCourse);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleCourse();
        }
      });
    });

    tracksContainer.querySelectorAll(".migration-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeAreaId = btn.dataset.targetArea;
        state.viewMode = "area";
        updateViewToggleButtons();
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function getOrderedSelectedCourses() {
    return [...state.selectedCourseIds]
      .map(id => allCoursesMap.get(id))
      .filter(Boolean)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }

  function renderPlanner() {
    const selected = getOrderedSelectedCourses();
    const totalHours = selected.reduce((acc, c) => acc + (c.horas || 0), 0);

    fabCount.textContent = selected.length;
    planTotalCourses.textContent = selected.length;
    planTotalHours.textContent = `${totalHours}h`;

    if (selected.length === 0) {
      plannerList.innerHTML = `<p class="empty-plan">Nenhum curso selecionado ainda. Clique nos cards das trilhas para montar seu itinerário.</p>`;
      return;
    }

    plannerList.innerHTML = selected
      .map(
        curso => `
        <div class="plan-item">
          <div class="plan-item-info">
            <span class="plan-step-badge ${curso.isFlexible ? "flex" : ""}">${curso.stepLabel}</span>
            <strong>${curso.nome}</strong>
            <span>${curso.areaNome} • ${curso.horas} horas</span>
          </div>
          <button class="remove-plan-btn" data-remove-id="${curso.id}" title="Remover curso">&times;</button>
        </div>
      `
      )
      .join("");

    plannerList.querySelectorAll(".remove-plan-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.selectedCourseIds.delete(btn.dataset.removeId);
        savePlan();
        renderTracks();
        renderPlanner();
      });
    });
  }

  function generateStudentPDF() {
    const selected = getOrderedSelectedCourses();

    if (selected.length === 0) {
      alert("Selecione ao menos um curso nas trilhas antes de gerar o PDF.");
      return;
    }

    const totalHours = selected.reduce((acc, c) => acc + (c.horas || 0), 0);
    const today = new Date().toLocaleDateString("pt-BR");
    const studentName = state.studentName.trim();

    const rowsHtml = selected
      .map((c, idx) => {
        const cat = categoryMeta[c.categoria] || categoryMeta.livre;
        return `
          <tr>
            <td style="text-align: center; font-weight: 700;">${idx + 1}</td>
            <td>
              <span class="pdf-step-pill ${c.isFlexible ? "flex" : ""}">${escapeHtml(c.stepLabel)}</span>
            </td>
            <td>
              <strong>${escapeHtml(c.nome)}</strong>
              ${c.alternativa ? `<div style="font-size: 8.5pt; color: #475569; margin-top: 2px;">${escapeHtml(c.alternativa)}</div>` : ""}
            </td>
            <td>${escapeHtml(c.areaNome)}</td>
            <td>${escapeHtml(cat.label)}</td>
            <td style="text-align: right; font-weight: 700; white-space: nowrap;">${c.horas}h</td>
          </tr>
        `;
      })
      .join("");

    printArea.innerHTML = `
      <div class="pdf-header">
        <div>
          <div class="pdf-kicker">Educação Profissional • Área de Tecnologia da Informação</div>
          <div class="pdf-title">Plano de Estudos — Itinerário Formativo de TI</div>
        </div>
        <div class="pdf-meta-box">
          <div><strong>Data de Emissão:</strong> ${today}</div>
          <div><strong>Organização:</strong> Ordem Pedagógica Sugerida</div>
        </div>
      </div>

      <div class="pdf-student-card">
        <div><strong>Estudante:</strong> ${studentName ? escapeHtml(studentName) : "Não informado"}</div>
        <div><strong>Total de Cursos:</strong> ${selected.length} título(s)</div>
        <div><strong>Carga Horária Total Estimada:</strong> ${totalHours} horas</div>
      </div>

      <table class="pdf-table">
        <thead>
          <tr>
            <th style="width: 36px; text-align: center;">#</th>
            <th style="width: 145px;">Progressão</th>
            <th>Curso / Formação</th>
            <th style="width: 120px;">Área de TI</th>
            <th style="width: 95px;">Modalidade</th>
            <th style="width: 75px; text-align: right;">Carga</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <div class="pdf-total-bar">
        <span>Resumo do Itinerário Selecionado: ${selected.length} curso(s)</span>
        <span>Carga Horária Total: ${totalHours} horas</span>
      </div>

      <div class="pdf-footer">
        <span>Trilhas sequenciais indicam ordem recomendada; módulos flexíveis podem ser cursados livremente.</span>
        <span>Desenvolvido por Ana Claudia (Kau Cunha)</span>
      </div>
    `;

    const previousTitle = document.title;
    document.title = studentName
      ? `Plano_de_Estudos_TI_${studentName.replace(/\s+/g, "_")}`
      : "Plano_de_Estudos_Itinerario_TI";

    window.print();

    setTimeout(() => {
      document.title = previousTitle;
    }, 500);
  }

  function openDrawer() {
    plannerDrawer.classList.add("open");
    plannerDrawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.hidden = false;
  }

  function closeDrawer() {
    plannerDrawer.classList.remove("open");
    plannerDrawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.hidden = true;
  }

  function renderAll() {
    renderTabs();
    renderTracks();
    renderPlanner();
  }

  searchInput.addEventListener("input", e => {
    state.searchQuery = e.target.value;
    clearSearchBtn.hidden = state.searchQuery.length === 0;
    renderTracks();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    renderTracks();
  });

  levelFilter.addEventListener("change", e => {
    state.levelFilter = e.target.value;
    renderTracks();
  });

  btnViewArea.addEventListener("click", () => {
    state.viewMode = "area";
    updateViewToggleButtons();
    renderAll();
  });

  btnViewAll.addEventListener("click", () => {
    state.viewMode = "all";
    updateViewToggleButtons();
    renderAll();
  });

  studentNameInput.addEventListener("input", e => {
    state.studentName = e.target.value;
    localStorage.setItem(STUDENT_NAME_KEY, state.studentName);
  });

  plannerFab.addEventListener("click", openDrawer);
  closeDrawerBtn.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

  btnClearPlan.addEventListener("click", () => {
    state.selectedCourseIds.clear();
    savePlan();
    renderTracks();
    renderPlanner();
  });

  btnExportPlan.addEventListener("click", async () => {
    const selected = getOrderedSelectedCourses();

    if (selected.length === 0) {
      alert("Selecione ao menos um curso antes de copiar o roteiro.");
      return;
    }

    const totalHours = selected.reduce((acc, c) => acc + c.horas, 0);
    const headerStudent = state.studentName.trim() ? `Estudante: ${state.studentName.trim()}\n` : "";
    const lines = [
      "ROTEIRO DE ESTUDOS DE TI (ORDEM SUGERIDA)",
      headerStudent + "------------------------------------------------------------",
      ...selected.map((c, i) => `${i + 1}. [${c.areaNome} | ${c.stepLabel}] ${c.nome} (${c.horas}h)`),
      "------------------------------------------------------------",
      `Total: ${selected.length} curso(s) | Carga horária estimada: ${totalHours} horas`
    ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      const originalText = btnExportPlan.textContent;
      btnExportPlan.textContent = "Copiado!";
      setTimeout(() => (btnExportPlan.textContent = originalText), 2000);
    } catch {
      alert(lines.join("\n"));
    }
  });

  btnPdfPlan.addEventListener("click", generateStudentPDF);

  renderGlobalStats();
  renderAll();
});
