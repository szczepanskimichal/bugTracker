function selectPage(page) {
  model.app.page = page;
  updateView()
}
function setStatusFilter(filter) {
  model.app.statusFilter = filter;
  updateView()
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