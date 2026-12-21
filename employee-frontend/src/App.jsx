import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:8085/api/employees";

function App() {
  const [employees, setEmployees] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const loadEmployees = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error();
      const data = await response.json();
      setEmployees(data);
    } catch {
      setMessage("Unable to load employees. Check your backend.");
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const resetForm = () => {
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      department: "",
    });
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Operation failed");

      setMessage(
        editingId
          ? "Employee updated successfully!"
          : "Employee added successfully!"
      );

      resetForm();
      setSearchResult(null);
      await loadEmployees();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const searchEmployee = async (event) => {
    event.preventDefault();
    setMessage("");
    setSearchResult(null);

    if (!searchId.trim()) {
      setMessage("Please enter an employee ID.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${searchId}`);

      if (response.status === 404) {
        setMessage("Employee not found.");
        return;
      }

      if (!response.ok) throw new Error("Search failed");

      const employee = await response.json();
      setSearchResult(employee);
    } catch {
      setMessage("Unable to search employee.");
    }
  };

  const editEmployee = (employee) => {
    setForm({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      department: employee.department,
    });
    setEditingId(employee.id);
    setMessage("Editing employee ID: " + employee.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteEmployee = async (id) => {
    if (!window.confirm(`Delete employee ID ${id}?`)) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Delete failed");

      setMessage("Employee deleted successfully!");

      if (editingId === id) resetForm();
      if (searchResult?.id === id) setSearchResult(null);

      await loadEmployees();
    } catch {
      setMessage("Unable to delete employee.");
    }
  };

  const EmployeeRow = ({ employee }) => (
    <tr>
      <td>{employee.id}</td>
      <td>{employee.firstName}</td>
      <td>{employee.lastName}</td>
      <td>{employee.email}</td>
      <td>{employee.department}</td>
      <td>
        <button
          className="edit-btn"
          onClick={() => editEmployee(employee)}
        >
          Edit
        </button>
        <button
          className="delete-btn"
          onClick={() => deleteEmployee(employee.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );

  return (
    <div className="app">
      <header className="header">
        <h1>Employee Management System</h1>
        <p>Manage your employees in one place</p>
      </header>

      <main className="container">
        <section className="stats">
          <div className="card">
            <h3>Total Employees</h3>
            <h2>{employees.length}</h2>
          </div>
        </section>

        {message && <p className="message">{message}</p>}

        <section className="employee-section">
          <h2>{editingId ? "Update Employee" : "Add Employee"}</h2>

          <form onSubmit={handleSubmit} className="employee-form">
            <input
              name="firstName"
              placeholder="First Name"
              value={form.firstName}
              onChange={handleChange}
              required
            />
            <input
              name="lastName"
              placeholder="Last Name"
              value={form.lastName}
              onChange={handleChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              name="department"
              placeholder="Department"
              value={form.department}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editingId ? "Update Employee" : "Add Employee"}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel Edit
              </button>
            )}
          </form>
        </section>

        <section className="employee-section">
          <h2>Search Employee by ID</h2>

          <form onSubmit={searchEmployee} className="search-form">
            <input
              type="number"
              min="1"
              placeholder="Enter Employee ID"
              value={searchId}
              onChange={(event) => setSearchId(event.target.value)}
            />
            <button type="submit">Search</button>
            <button
              type="button"
              onClick={() => {
                setSearchResult(null);
                setSearchId("");
                setMessage("");
              }}
            >
              Clear
            </button>
          </form>

          {searchResult && (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <EmployeeRow employee={searchResult} />
              </tbody>
            </table>
          )}
        </section>

        <section className="employee-section">
          <h2>All Employees</h2>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.length > 0 ? (
                  employees.map((employee) => (
                    <EmployeeRow key={employee.id} employee={employee} />
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">No employees found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
