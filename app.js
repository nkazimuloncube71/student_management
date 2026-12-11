const STORAGE_KEY = "student_management.records";

const starterStudents = [
  { id: 105, firstName: "Maya", surname: "Chen", age: 17, email: "maya.chen@example.com" },
  { id: 104, firstName: "Jordan", surname: "Patel", age: 19, email: "jordan.patel@example.com" },
  { id: 103, firstName: "Sofia", surname: "Reyes", age: 20, email: "sofia.reyes@example.com" },
  { id: 102, firstName: "Ethan", surname: "Brooks", age: 18, email: "ethan.brooks@example.com" },
  { id: 101, firstName: "Amara", surname: "Okafor", age: 16, email: "amara.okafor@example.com" },
  { id: 100, firstName: "Noah", surname: "Williams", age: 21, email: "noah.williams@example.com" },
  { id: 99, firstName: "Priya", surname: "Shah", age: 18, email: "priya.shah@example.com" },
  { id: 98, firstName: "Lucas", surname: "Bennett", age: 19, email: "lucas.bennett@example.com" },
  { id: 97, firstName: "Grace", surname: "Kim", age: 17, email: "grace.kim@example.com" },
  { id: 96, firstName: "Oliver", surname: "Smith", age: 20, email: "oliver.smith@example.com" },
  { id: 95, firstName: "Nia", surname: "Johnson", age: 16, email: "nia.johnson@example.com" },
];

const elements = {
  pageTitle: document.querySelector("#page-title"),
  pageDescription: document.querySelector("#page-description"),
  recordTitle: document.querySelector("#records-title"),
  recordDescription: document.querySelector("#records-description"),
  recordCount: document.querySelector("[data-record-count]"),
  recordSummary: document.querySelector("#records-summary"),
  rows: document.querySelector("#student-rows"),
  emptyState: document.querySelector("#empty-state"),
  searchBox: document.querySelector("#search-box"),
  search: document.querySelector("#student-search"),
  viewAll: document.querySelector("#view-all"),
  form: document.querySelector("#student-form"),
  formPanel: document.querySelector("#student-form-panel"),
  formTitle: document.querySelector("#form-title"),
  formKicker: document.querySelector("#form-kicker"),
  submitLabel: document.querySelector("#submit-label"),
  cancelEdit: document.querySelector("#cancel-edit"),
  toast: document.querySelector("#toast"),
};

let students = loadStudents();
let activeView = "dashboard";
let editingId = null;
let toastTimer;

function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [...starterStudents];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new TypeError("Saved student data must be a list.");
    return parsed;
  } catch (error) {
    console.error("Could not load saved student records:", error);
    window.setTimeout(() => showToast("Saved records could not be loaded. Showing sample records instead.", true), 0);
    return [...starterStudents];
  }
}

function saveStudents() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    return true;
  } catch (error) {
    console.error("Could not save student records:", error);
    showToast("Your changes could not be saved in this browser.", true);
    return false;
  }
}

function commitStudents(nextStudents) {
  const previousStudents = students;
  students = nextStudents;
  if (saveStudents()) return true;
  students = previousStudents;
  return false;
}

function showToast(message, isError = false) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.toggle("is-error", isError);
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 3200);
}

function makeCell(content, className) {
  const cell = document.createElement("td");
  if (className) cell.className = className;
  if (content instanceof Node) cell.append(content);
  else cell.textContent = content;
  return cell;
}

function makeActionButton(label, icon, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `icon-button ${className}`;
  button.setAttribute("aria-label", label);
  button.title = label;
  button.innerHTML = icon;
  button.addEventListener("click", onClick);
  return button;
}

function getInitials(student) {
  return `${student.firstName.charAt(0)}${student.surname.charAt(0)}`.toUpperCase();
}

function renderStudent(student) {
  const row = document.createElement("tr");
  const identity = document.createElement("div");
  identity.className = "student-cell";
  const avatar = document.createElement("span");
  avatar.className = "avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = getInitials(student);
  const name = document.createElement("span");
  name.className = "student-name";
  const fullName = document.createElement("strong");
  fullName.textContent = `${student.firstName} ${student.surname}`;
  const id = document.createElement("small");
  id.textContent = `ID ${student.id}`;
  name.append(fullName, id);
  identity.append(avatar, name);

  const actions = document.createElement("div");
  actions.className = "row-actions";
  actions.append(
    makeActionButton(
      `Edit ${student.firstName}`,
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z" /></svg>',
      "",
      () => beginEdit(student.id),
    ),
    makeActionButton(
      `Delete ${student.firstName}`,
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M5 7l1 13h12l1-13M9 7V4h6v3" /></svg>',
      "delete",
      () => deleteStudent(student.id),
    ),
  );

  row.append(
    makeCell(identity),
    makeCell(student.age ? String(student.age) : "—"),
    makeCell(student.email || "—", "email-cell"),
    makeCell(actions),
  );
  return row;
}

function render() {
  const hasSearch = activeView === "students";
  const query = elements.search.value.trim().toLocaleLowerCase();
  const filtered = students.filter((student) => {
    const searchable = `${student.firstName} ${student.surname} ${student.email}`.toLocaleLowerCase();
    return searchable.includes(query);
  });
  const visible = hasSearch ? filtered : filtered.slice(0, 5);

  elements.rows.replaceChildren(...visible.map(renderStudent));
  elements.emptyState.hidden = visible.length > 0;
  elements.recordCount.textContent = String(filtered.length);
  elements.recordSummary.textContent = `Showing ${visible.length} of ${students.length} students`;
  elements.viewAll.hidden = hasSearch || students.length <= 5;
  elements.viewAll.innerHTML = 'View all students <span aria-hidden="true">→</span>';
  elements.searchBox.classList.toggle("is-visible", hasSearch);

  document.querySelector('[data-stat="total"]').textContent = String(students.length);
  document.querySelector('[data-stat="email"]').textContent = String(students.filter((student) => student.email).length);
  document.querySelector('[data-stat="age"]').textContent = String(students.filter((student) => student.age).length);

  const viewDetails = {
    dashboard: ["Dashboard", "A clear view of your student records.", "Recent students", "A quick look at your latest records."],
    students: ["Students", "Browse and manage all student records.", "All students", "Browse and manage your records."],
    add: ["Add student", "Create a new student profile.", "Recent students", "A quick look at your latest records."],
  }[activeView];
  elements.pageTitle.textContent = viewDetails[0];
  elements.pageDescription.textContent = viewDetails[1];
  elements.recordTitle.textContent = viewDetails[2];
  elements.recordDescription.textContent = viewDetails[3];

  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === activeView && button.classList.contains("nav-link"));
    if (button.classList.contains("nav-link")) button.setAttribute("aria-current", button.dataset.view === activeView ? "page" : "false");
  });
}

function setView(view) {
  activeView = view;
  if (view === "add") {
    elements.formPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    elements.form.elements.firstName.focus({ preventScroll: true });
  }
  render();
}

function resetForm() {
  editingId = null;
  elements.form.reset();
  elements.formTitle.textContent = "Add a student";
  elements.formKicker.textContent = "New record";
  elements.submitLabel.textContent = "Create student";
  elements.cancelEdit.hidden = true;
}

function beginEdit(id) {
  const student = students.find((record) => record.id === id);
  if (!student) {
    showToast("That student record could not be found.", true);
    return;
  }
  editingId = id;
  elements.form.elements.firstName.value = student.firstName;
  elements.form.elements.surname.value = student.surname;
  elements.form.elements.age.value = student.age || "";
  elements.form.elements.email.value = student.email || "";
  elements.formTitle.textContent = "Edit student";
  elements.formKicker.textContent = "Update record";
  elements.submitLabel.textContent = "Save changes";
  elements.cancelEdit.hidden = false;
  setView("add");
}

function deleteStudent(id) {
  const student = students.find((record) => record.id === id);
  if (!student) {
    showToast("That student record could not be found.", true);
    return;
  }
  if (!window.confirm(`Delete ${student.firstName} ${student.surname} from your records?`)) return;
  if (commitStudents(students.filter((record) => record.id !== id))) {
    if (editingId === id) resetForm();
    render();
    showToast(`${student.firstName} ${student.surname} was removed.`);
  }
}

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(elements.form);
  const firstName = String(formData.get("firstName") || "").trim();
  const surname = String(formData.get("surname") || "").trim();
  const rawAge = String(formData.get("age") || "").trim();
  const age = rawAge ? Number(rawAge) : null;
  const email = String(formData.get("email") || "").trim();

  if (!firstName || !surname) {
    showToast("Enter both a first name and a surname.", true);
    return;
  }
  if (rawAge && (!Number.isInteger(age) || age < 1 || age > 120)) {
    showToast("Enter an age between 1 and 120.", true);
    return;
  }

  const wasEditing = editingId !== null;
  const nextStudents = wasEditing
    ? students.map((student) => student.id === editingId
      ? { ...student, firstName, surname, age, email }
      : student)
    : [{ id: Date.now(), firstName, surname, age, email }, ...students];

  if (commitStudents(nextStudents)) {
    showToast(wasEditing ? "Student details updated." : "Student added successfully.");
    resetForm();
    elements.search.value = "";
    setView("dashboard");
  }
});

elements.cancelEdit.addEventListener("click", () => {
  resetForm();
  setView("dashboard");
});

elements.search.addEventListener("input", render);

elements.viewAll.addEventListener("click", () => {
  setView("students");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    setView("students");
    elements.search.focus();
  }
  if (event.key === "Escape" && editingId !== null) {
    resetForm();
    setView("dashboard");
  }
});

render();
