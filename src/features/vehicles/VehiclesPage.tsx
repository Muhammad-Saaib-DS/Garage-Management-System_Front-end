import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchVehicles, createVehicle, updateVehicle, deleteVehicle } from "./vehiclesSlice";
import { fetchOwners } from "../owners/ownersSlice";
import type { Vehicle } from "../../types";
import PageHeader from "../../components/common/PageHeader";
import DataTable, { type Column } from "../../components/common/DataTable";
import Modal from "../../components/common/Modal";
import EntityForm, { type FieldConfig } from "../../components/common/EntityForm";

export default function VehiclesPage() {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.vehicles);
  const owners = useAppSelector((state) => state.owners.items);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

  useEffect(() => {
    dispatch(fetchVehicles());
    dispatch(fetchOwners());
  }, [dispatch]);

  const ownerLookup = (id: number) => owners.find((o) => o.owner_id === id)?.full_name || `#${id}`;

  const fields: FieldConfig[] = [
    {
      name: "owner_id",
      label: "Owner",
      type: "select",
      required: true,
      options: owners.map((o) => ({ value: o.owner_id, label: o.full_name })),
    },
    { name: "make", label: "Make", type: "text", required: true },
    { name: "model", label: "Model", type: "text", required: true },
    { name: "year", label: "Year", type: "number", required: true },
    { name: "vin", label: "VIN", type: "text", required: true },
    { name: "license_plate", label: "License plate", type: "text", required: true },
  ];

  const openAddModal = () => {
    setEditingVehicle(null);
    setModalOpen(true);
  };

  const openEditModal = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setModalOpen(true);
  };

  const handleSubmit = async (values: Record<string, any>) => {
    const payload = {
      ...values,
      owner_id: Number(values.owner_id),
      year: Number(values.year),
    };
    if (editingVehicle) {
      await dispatch(updateVehicle({ id: editingVehicle.vehicle_id, payload })).unwrap();
    } else {
      await dispatch(createVehicle(payload)).unwrap();
    }
    setModalOpen(false);
  };

  const handleDelete = (vehicle: Vehicle) => {
    if (confirm(`Delete vehicle "${vehicle.make} ${vehicle.model}"?`)) {
      dispatch(deleteVehicle(vehicle.vehicle_id));
    }
  };

  const columns: Column<Vehicle>[] = [
    { header: "ID", render: (v) => v.vehicle_id, mono: true },
    { header: "Owner", render: (v) => ownerLookup(v.owner_id) },
    { header: "Make", render: (v) => v.make },
    { header: "Model", render: (v) => v.model },
    { header: "Year", render: (v) => v.year, mono: true },
    { header: "Plate", render: (v) => v.license_plate, mono: true },
    { header: "VIN", render: (v) => v.vin, mono: true },
  ];

  return (
    <div>
      <PageHeader
        title="Vehicles"
        subtitle="Cars and bikes registered in the system."
        action={
          <button className="btn btn--primary" onClick={openAddModal}>
            + Add vehicle
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={items}
        loading={status === "loading"}
        emptyMessage="No vehicles registered yet."
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {modalOpen && (
        <Modal
          title={editingVehicle ? "Edit vehicle" : "Add vehicle"}
          onClose={() => setModalOpen(false)}
        >
          <EntityForm
            fields={fields}
            initialValues={
              editingVehicle ?? {
                owner_id: "",
                make: "",
                model: "",
                year: "",
                vin: "",
                license_plate: "",
              }
            }
            onSubmit={handleSubmit}
            onCancel={() => setModalOpen(false)}
            submitLabel={editingVehicle ? "Save changes" : "Add vehicle"}
          />
        </Modal>
      )}
    </div>
  );
}