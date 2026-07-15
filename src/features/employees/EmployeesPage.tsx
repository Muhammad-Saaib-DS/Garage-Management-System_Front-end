import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  fetchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  setEmployeeCredentials,
} from "./employeesSlice";
import type { Employee } from "../../types";
import PageHeader from "../../components/common/PageHeader";
import DataTable, { type Column } from "../../components/common/DataTable";
import Modal from "../../components/common/Modal";
import EntityForm, { type FieldConfig } from "../../components/common/EntityForm";

const FIELDS: FieldConfig[] = [
  { name: "full_name", label: "Full name", type: "text", required: true },
  { name: "phone", label: "Phone", type: "text", required: true },
  {
    name: "role",
    label: "Role",
    type: "select",
    required: true,
    options: [
      { value: "Mechanic", label: "Mechanic" },
      { value: "Supervisor", label: "Supervisor" },
      { value: "Receptionist", label: "Receptionist" },
    ],
  },
  { name: "salary", label: "Salary (PKR)", type: "number", step: "0.01", required: true },
  { name: "hire_date", label: "Hire date", type: "date", required: true },
];

export default function EmployeesPage() {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.employees);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  const [credentialsModalOpen, setCredentialsModalOpen] = useState(false);
  const [credentialsEmployee, setCredentialsEmployee] = useState<Employee | null>(null);
  const [credUsername, setCredUsername] = useState("");
  const [credPassword, setCredPassword] = useState("");
  const [credError, setCredError] = useState<string | null>(null);
  const [credLoading, setCredLoading] = useState(false);

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  const openAddModal = () => {
    setEditingEmployee(null);
    setModalOpen(true);
  };

  const openEditModal = (employee: Employee) => {
    setEditingEmployee(employee);
    setModalOpen(true);
  };

  const handleSubmit = async (values: Record<string, any>) => {
    const payload = { ...values, salary: Number(values.salary) };
    if (editingEmployee) {
      await dispatch(updateEmployee({ id: editingEmployee.employee_id, payload })).unwrap();
    } else {
      await dispatch(createEmployee(payload)).unwrap();
    }
    setModalOpen(false);
  };

  const handleDelete = (employee: Employee) => {
    if (confirm(`Delete employee "${employee.full_name}"?`)) {
      dispatch(deleteEmployee(employee.employee_id));
    }
  };

  const openCredentialsModal = (employee: Employee) => {
    setCredentialsEmployee(employee);
    setCredUsername(employee.username ?? "");
    setCredPassword("");
    setCredError(null);
    setCredentialsModalOpen(true);
  };

  const closeCredentialsModal = () => {
    setCredentialsModalOpen(false);
    setCredentialsEmployee(null);
    setCredUsername("");
    setCredPassword("");
    setCredError(null);
  };

  const handleCredentialsSubmit = async () => {
    if (!credentialsEmployee) return;
    setCredError(null);

    if (!credUsername.trim() || !credPassword) {
      setCredError("Username and password are required");
      return;
    }
    if (credPassword.length < 6) {
      setCredError("Password must be at least 6 characters");
      return;
    }

    setCredLoading(true);
    try {
      await dispatch(
        setEmployeeCredentials({
          id: credentialsEmployee.employee_id,
          username: credUsername.trim(),
          password: credPassword,
        })
      ).unwrap();
      await dispatch(fetchEmployees());
      closeCredentialsModal();
    } catch (err: any) {
      setCredError(typeof err === "string" ? err : "Failed to set credentials");
    } finally {
      setCredLoading(false);
    }
  };

  const columns: Column<Employee>[] = [
    { header: "ID", render: (e) => e.employee_id, mono: true },
    { header: "Name", render: (e) => e.full_name },
    { header: "Phone", render: (e) => e.phone, mono: true },
    { header: "Role", render: (e) => e.role },
    { header: "Salary", render: (e) => `Rs. ${Number(e.salary).toLocaleString()}`, mono: true },
    { header: "Hired", render: (e) => e.hire_date },
    {
      header: "Login",
      render: (e) =>
        e.username ? (
          <span className="mono">{e.username}</span>
        ) : (
          <span style={{ opacity: 0.5 }}>Not set</span>
        ),
    },
    {
      header: "Credentials",
      render: (e) => (
        <button
          className="btn btn--secondary"
          onClick={() => openCredentialsModal(e)}
        >
          {e.username ? "Reset login" : "Set login"}
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Employees"
        subtitle="Mechanics and staff who perform services."
        action={
          <button className="btn btn--primary" onClick={openAddModal}>
            + Add employee
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={items}
        loading={status === "loading"}
        emptyMessage="No employees yet."
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {modalOpen && (
        <Modal
          title={editingEmployee ? "Edit employee" : "Add employee"}
          onClose={() => setModalOpen(false)}
        >
          <EntityForm
            fields={FIELDS}
            initialValues={
              editingEmployee ?? {
                full_name: "",
                phone: "",
                role: "",
                salary: "",
                hire_date: "",
              }
            }
            onSubmit={handleSubmit}
            onCancel={() => setModalOpen(false)}
            submitLabel={editingEmployee ? "Save changes" : "Add employee"}
          />
        </Modal>
      )}

      {credentialsModalOpen && credentialsEmployee && (
        <Modal
          title={`Set login for ${credentialsEmployee.full_name}`}
          onClose={closeCredentialsModal}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div>
              <label>Username</label>
              <input
                type="text"
                className="input"
                value={credUsername}
                onChange={(e) => setCredUsername(e.target.value)}
                placeholder="e.g. saad"
              />
            </div>
            <div>
              <label>Password</label>
              <input
                type="password"
                className="input"
                value={credPassword}
                onChange={(e) => setCredPassword(e.target.value)}
                placeholder="At least 6 characters"
              />
            </div>
            {credError && <div style={{ color: "red" }}>{credError}</div>}
            <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
              <button className="btn btn--secondary" onClick={closeCredentialsModal} disabled={credLoading}>
                Cancel
              </button>
              <button className="btn btn--primary" onClick={handleCredentialsSubmit} disabled={credLoading}>
                {credLoading ? "Saving..." : "Save credentials"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}