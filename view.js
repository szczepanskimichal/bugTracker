function updateView() {
  document.getElementById("app").innerHTML = /*HTML*/ `
        <h1>BugTracker</h1>
        ${createButtonsHtml()}
        ${renderPage()}
    `;
}

function overViewHtml() {
  const errors = getOverviewErrors();
  let html = /*HTML*/ `
    <h2>Oversikt</h2>
    <div class="filter-group">
      <button onclick="setStatusFilter('all')">Alle</button>
      <button onclick="setStatusFilter('open')">Open</button>
      <button onclick="setStatusFilter('closed')">Closed</button>
    </div>
    <div class="filter-group">
       <button onclick="setDateSort('updatedAt')">Sort by Updated At</button>
        <button onclick="setDateSort('createdAt')">Sort by Created At</button>
    </div>
    <p>Aktivt filter: <b>${getStatusFilterLabel(model.app.statusFilter)}</b></p>
    <p>Sortering: <b>${model.app.dateSort === "updatedAt" ? "Sist oppdatert" : "Nyest opprettet"}</b></p>
  `;

  for (let error of errors) {
    const personName = getPersonName(error.personId);
    html += /*HTML*/ `
        <div class="error-card">
          <h3>${error.title}</h3>
          <p>Description: ${error.description}</p>
          <p>
            Assigned: 
            <b>${personName ? personName : "Ikke satt"}</b>
          </p>
          <p class="severity-${error.severity}">
            Severity: ${error.severity}
          </p>
          <p>Created: ${formatDateTime(error.createdAt)}</p>
          <p>Updated: ${formatDateTime(error.updatedAt)}</p>
          <p>
            Status: ${error.status}
          </p>
          <button onclick="deleteError(${error.id})" ${error.status !== "closed" ? "disabled" : ""}>Slett</button>
          <button onclick="toggleStatus(${error.id})">
           ${error.status === "open" ? "Merk som closed" : "Merk som open"}
        </button>
       
        </div>
      `;
  }

  return html;
}

function createButtonsHtml() {
  return /*HTML*/ `
  <div class="nav-buttons">
    <button ${isActive("overview")} onclick="selectPage('overview')">Oversikt</button>
    <button ${isActive("search")} onclick="selectPage('search')">Søk</button>
    <button ${isActive("addErrors")} onclick="selectPage('addErrors')">Legg til</button>
  </div>
  `;
}

function isActive(currentPage) {
  return model.app.page == currentPage ? "class='active'" : "";
}

function renderPage() {
  if (model.app.page == "overview") {
    return overViewHtml();
  } else if (model.app.page == "search") {
    return searchErrorsHtml();
  } else if (model.app.page == "addErrors") {
    return addErrorsHtml();
  }
}

function searchErrorsHtml() {
  const errors = getSearchResults();
  let html = /*HTML*/ `
    <h2>Søk</h2>
    <input
      type="text"
      placeholder="Søk etter feil..."
      onChange="updateSearchText(this.value)"
    />
  `;
  for (let i = 0; i < errors.length; i++) {
    const error = errors[i];
    html += /*HTML*/ `
      <div class="error-card">
        <h3>${error.title}</h3>
        <p>Description: ${error.description}</p>
        <p>
          Assigned: 
          <b>${getPersonName(error.personId)}</b>
        </p>
        <p class="severity-${error.severity}">
          Severity: ${error.severity}
        </p>
        <p>
          Status: ${error.status}
        </p>
      </div>
    `;
  }
  return html;
}

function addErrorsHtml() {
  const form = model.app.addErrorForm;
  return /*HTML*/ `
    <h2>Legg til en feil</h2>
    <div class="add-error-form">
    ${model.app.addErrorFormError ? `<p class="form-error">${model.app.addErrorFormError}</p>` : "" }
      <input type="text" placeholder="Tittel" value="${form.title}" oninput="updateAddErrorField('title', this.value)"/>
      <textarea style="resize:none" placeholder="Beskriv feilen" oninput="updateAddErrorField('description', this.value)">${form.description}</textarea>
      <label>Alvorlighetsgrad:</label>
      <select onchange="updateAddErrorField('severity', this.value)">
        <option value="" ${isSelected(form.severity, "")}>-- Velg --</option>
        <option value="low" ${isSelected(form.severity, "low")}>Low</option>
        <option value="medium" ${isSelected(form.severity, "medium")}>Medium</option>
        <option value="high" ${isSelected(form.severity, "high")}>High</option>
      </select>
      <label>Prioritet:</label>
      <select onchange="updateAddErrorField('priority', this.value)">
        <option value="" ${isSelected(form.priority, "")}>-- Velg --</option>
        <option value="low" ${isSelected(form.priority, "low")}>Low</option>
        <option value="medium" ${isSelected(form.priority, "medium")}>Medium</option>
        <option value="high" ${isSelected(form.priority, "high")}>High</option>
      </select>
      <label>Ansvarlig:</label>
      <select onchange="updateAddErrorField('personId', this.value)">
        <option value="" ${isSelected(form.personId, "")}>-- Ikke satt --</option>
        ${model.data.persons.map((p) => `<option value="${p.id}" ${isSelected(form.personId, String(p.id))}>${p.name}</option>`).join("")}
      </select>
      <button onclick="saveError()">Lagre</button>
    </div>
  `;
}
function formatDateTime(value) {
  if (!value) {
    return "Ikke tilgjengelig";
  }

  return new Date(value).toLocaleString("nb-NO");
}
updateView();
