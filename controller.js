function selectPage(page) {
  model.app.page = page;
  updateView()
}
function setStatusFilter(filter) {
  model.app.statusFilter = filter;
  updateView()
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
updateView();