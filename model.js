const model = {
  app: {
    page: "overview",
    searchText: "",
    statusFilter: "all",
    dateSort:"updatedAt",
    addErrorForm: {
      title: "",
      description: "",
      severity: "",
      priority: "",
      personId: "",
    },
    addErrorFormError: "",
  },

  data: {
    persons: [
      { id: 1, name: "Per" },
      { id: 2, name: "Pål" },
      { id: 3, name: "Espen" },
    ],
    errors: [
      {
        id: 1,
        title: "Login bug",
        description: "Error når du sender inn pålogging skjema",
        severity: "high",
        priority: "high",
        status: "open",
        personId: 1,
        createdAt: "2024-06-01T12:00:00Z",
        updatedAt: "2024-06-01T12:00:00Z",
      },
      {
        id: 2,
        title: "Layout på mobilen",
        description: "Layout funker ikke på mobilen",
        severity: "low",
        priority: "medium",
        status: "closed",
        personId: 2,
        createdAt: "2024-06-01T12:00:00Z",
        updatedAt: "2024-06-01T12:00:00Z",
      },
    ],
  },
};
