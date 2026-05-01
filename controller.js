function selectPage(page) {
  model.app.page = page;
  updateView()
}
function setStatusFilter(filter) {
  model.app.statusFilter = filter;
  updateView()
}
function updateSearchText(value) {
  model.app.searchText = value;
  updateView();
}
function updateAddErrorField(field, value) {
  model.app.addErrorForm[field] = value;
  model.app.addErrorFormError = "";  
}
function getPersonName(personId){
  for (let i = 0; i < model.data.persons.length; i++){
    const person = model.data.persons[i];
    if (person.id === personId) {
      return person.name;
    }
  }
  return "Ikke satt"
}
function toggleStatus(errorId) {
  const error = getErrorById(errorId);
  if (error === null) {
    return;
  }
  if(error.status === "open") {
    error.status = "closed";
  } else {
    error.status = "open";
  }
  error.updatedAt = new Date().toISOString();
  updateView();
}

function saveError() {
  const form = model.app.addErrorForm;
  const title = form.title.trim();
  const description = form.description.trim();
  const severity = form.severity;
  const priority = form.priority;
  if (title === "" || description === "" || severity === "" || priority === "") {
    model.app.addErrorFormError = "Fyll inn tittel, beskrivelse, alvorlighetsgrad og prioritet.";
    updateView();
    return;
  }
  const now = new Date().toISOString();
  const newError = {
    id: getNextErrorId(),
    title: title,
    description: description,
    severity: severity,
    priority: priority,
    status: "open",
    personId: form.personId === "" ? null : Number(form.personId),
    createdAt: now,
    updatedAt: now,
  };
  model.data.errors.push(newError);
  resetAddErrorForm();
  
  model.app.page = "overview";
  model.app.statusFilter = "all";
  
  updateView();
}
function getErrorById(errorId) {
  for (let i = 0; i < model.data.errors.length; i++) {
    const error = model.data.errors[i];
    if (error.id === errorId) {
      return error;
    }
  }
  return null;
}
function deleteError(errorId) {
  const error = getErrorById(errorId);
  if (error === null) {
    return;
  } else {
    if(error.status !== "closed") {
      return;
    }
  }
  const newErrors = [];
  for (let i = 0; i < model.data.errors.length; i++) {
    const currentError = model.data.errors[i];
    if (currentError.id !== errorId) {
      newErrors.push(currentError);
    }
  }
  model.data.errors = newErrors;
  updateView();
}
function getOverviewErrors() {
  const filter = model.app.statusFilter;
  const errors = []
  if (filter === "all") {
    return model.data.errors;
  } else {
    for (let i = 0; i < model.data.errors.length; i++) {
      const error = model.data.errors[i];
      if (error.status === filter) {
        errors.push(error);
      }
    }
    return errors;
  }
}

function getStatusFilterLabel(filter) {
  if (filter === 'open') {
    return 'Open';
  } else if (filter === 'closed') {
    return 'Closed';
  } else {
    return 'Alle';
  }
}
function resetAddErrorForm() {
  model.app.addErrorForm = {
    title: "",
    description: "",
    severity: "",
    priority: "",
    personId: "",
  }
  model.app.addErrorFormError = "";
}
function getNextErrorId() {
  let maxId = 0;
  for (let i = 0; i < model.data.errors.length; i++){
    const error = model.data.errors[i];
    if (error.id > maxId) {
      maxId = error.id;
    }
  }
  return maxId + 1;
}
function isSelected(value, expectedValue) {
  return value === expectedValue ? "selected" : "";
}
updateView();