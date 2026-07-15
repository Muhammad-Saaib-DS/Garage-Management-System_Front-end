import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchServices, createService, updateService, deleteService } from "./servicesSlice";
import { fetchVehicles } from "../vehicles/vehiclesSlice";
import { fetchEmployees } from "../employees/employeesSlice";
import type { Service } from "../../types";
import PageHeader from "../../components/common/PageHeader";
import DataTable, { type Column } from "../../components/common/DataTable";
import Modal from "../../components/common/Modal";
import EntityForm, { type FieldConfig } from "../../components/common/EntityForm";
import StatusBadge from "../../components/common/StatusBadge";

export default function ServicesPage() {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.services);
  const vehicles = useAppSelector((state) => state.vehicles.items);
  const employees = useAppSelector((state) => state.employees.items);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  useEffect(() => {
    dispatch(fetchServices());
    dispatch(fetchVehicles());
    dispatch(fetchEmployees());
  }, [dispatch]);

  const vehicleLabel = (id: number) => {
    const v = vehicles.find((v) => v.vehicle_id === id);
    return v ? `${v.make} ${v.model} (${v.license_plate})` : `#${id}`;
  };
  const employeeLabel = (id: number) => employees.find((e) => e.employee_id === id)?.full_name || `#${id}`;

  const fields: FieldConfig[] = [
    {
      name: "vehicle_id",
      label: "Vehicle",
      type: "select",
      required: true,
      options: vehicles.map((v) => ({
        value: v.vehicle_id,
        label: `${v.make} ${v.model} (${v.license_plate})`,
      })),
    },
    {
      name: "employee_id",
      label: "Mechanic",
      type: "select",
      required: true,
      options: employees.map((e) => ({ value: e.employee_id, label: e.full_name })),
    },
    { name: "service_date", label: "Service date", type: "date", required: true },
    { name: "description", label: "Description", type: "textarea" },
    { name: "labor_cost", label: "Labor cost (PKR)", type: "number", step: "0.01", required: true },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      options: [
        { value: "Pending", label: "Pending" },
        { value: "In Progress", label: "In Progress" },
        { value: "Completed", label: "Completed" },
      ],
    },
  ];

  const openAddModal = () => {
    setEditingService(null);
    setModalOpen(true);
  };

  const openEditModal = (service: Service) => {
    setEditingService(service);
    setModalOpen(true);
  };

  const handleSubmit = async (values: Record<string, any>) => {
    const payload = {
      ...values,
      vehicle_id: Number(values.vehicle_id),
      employee_id: Number(values.employee_id),
      labor_cost: Number(values.labor_cost),
    };
    if (editingService) {
      await dispatch(updateService({ id: editingService.service_id, payload })).unwrap();
    } else {
      await dispatch(createService(payload)).unwrap();
    }
    setModalOpen(false);
  };

  const handleDelete = (service: Service) => {
    if (confirm(`Delete service #${service.service_id}?`)) {
      dispatch(deleteService(service.service_id));
    }
  };

  const columns: Column<Service>[] = [
    { header: "ID", render: (s) => s.service_id, mono: true },
    { header: "Vehicle", render: (s) => vehicleLabel(s.vehicle_id) },
    { header: "Mechanic", render: (s) => employeeLabel(s.employee_id) },
    { header: "Date", render: (s) => s.service_date, mono: true },
    { header: "Labor cost", render: (s) => `Rs. ${Number(s.labor_cost).toLocaleString()}`, mono: true },
    { header: "Status", render: (s) => <StatusBadge status={s.status} /> },
    {
      header: "Invoice",
      render: (s) => (
        <Link className="btn btn--ghost" to={`/services/${s.service_id}/invoice`}>
          Invoice
        </Link>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Services"
        subtitle="Repair and maintenance jobs."
        action={
          <button className="btn btn--primary" onClick={openAddModal}>
            + Add service
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={items}
        loading={status === "loading"}
        emptyMessage="No service records yet."
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {modalOpen && (
        <Modal
          title={editingService ? "Edit service" : "Add service"}
          onClose={() => setModalOpen(false)}
        >
          <EntityForm
            fields={fields}
            initialValues={
              editingService ?? {
                vehicle_id: "",
                employee_id: "",
                service_date: "",
                description: "",
                labor_cost: "",
                status: "Pending",
              }
            }
            onSubmit={handleSubmit}
            onCancel={() => setModalOpen(false)}
            submitLabel={editingService ? "Save changes" : "Add service"}
          />
        </Modal>
      )}
    </div>
  );
}