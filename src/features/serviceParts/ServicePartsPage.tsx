import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  fetchServiceParts,
  createServicePart,
  updateServicePart,
  deleteServicePart,
} from "./servicePartsSlice";
import { fetchServices } from "../services/servicesSlice";
import { fetchParts } from "../parts/partsSlice";
import type { ServicePart } from "../../types";
import PageHeader from "../../components/common/PageHeader";
import DataTable, { type Column } from "../../components/common/DataTable";
import Modal from "../../components/common/Modal";
import EntityForm, { type FieldConfig } from "../../components/common/EntityForm";

export default function ServicePartsPage() {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.serviceParts);
  const services = useAppSelector((state) => state.services.items);
  const parts = useAppSelector((state) => state.parts.items);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState<ServicePart | null>(null);

  useEffect(() => {
    dispatch(fetchServiceParts());
    dispatch(fetchServices());
    dispatch(fetchParts());
  }, [dispatch]);

  const partLabel = (id: number) => parts.find((p) => p.part_id === id)?.part_name || `#${id}`;

  const fields: FieldConfig[] = [
    {
      name: "service_id",
      label: "Service",
      type: "select",
      required: true,
      options: services.map((s) => ({ value: s.service_id, label: `Service #${s.service_id}` })),
    },
    {
      name: "part_id",
      label: "Part",
      type: "select",
      required: true,
      options: parts.map((p) => ({ value: p.part_id, label: p.part_name })),
    },
    { name: "quantity_used", label: "Quantity used", type: "number", required: true },
  ];

  const openAddModal = () => {
    setEditingRow(null);
    setModalOpen(true);
  };

  const openEditModal = (row: ServicePart) => {
    setEditingRow(row);
    setModalOpen(true);
  };

  const handleSubmit = async (values: Record<string, any>) => {
    const payload = {
      service_id: Number(values.service_id),
      part_id: Number(values.part_id),
      quantity_used: Number(values.quantity_used),
    };
    if (editingRow) {
      await dispatch(
        updateServicePart({
          serviceId: editingRow.service_id,
          partId: editingRow.part_id,
          payload: { quantity_used: payload.quantity_used },
        })
      ).unwrap();
    } else {
      await dispatch(createServicePart(payload)).unwrap();
    }
    setModalOpen(false);
  };

  const handleDelete = (row: ServicePart) => {
    if (confirm(`Remove this part from service #${row.service_id}?`)) {
      dispatch(deleteServicePart({ serviceId: row.service_id, partId: row.part_id }));
    }
  };

  const columns: Column<ServicePart>[] = [
    { header: "Service", render: (r) => `#${r.service_id}`, mono: true },
    { header: "Part", render: (r) => partLabel(r.part_id) },
    { header: "Quantity used", render: (r) => r.quantity_used, mono: true },
  ];

  return (
    <div>
      <PageHeader
        title="Parts Used"
        subtitle="Which parts were used in which service (links Services ↔ Parts)."
        action={
          <button className="btn btn--primary" onClick={openAddModal}>
            + Log part usage
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={items}
        loading={status === "loading"}
        emptyMessage="No parts have been logged against any service yet."
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {modalOpen && (
        <Modal
          title={editingRow ? "Edit part usage" : "Log part usage"}
          onClose={() => setModalOpen(false)}
        >
          <EntityForm
            fields={editingRow ? fields.filter((f) => f.name === "quantity_used") : fields}
            initialValues={
              editingRow ?? { service_id: "", part_id: "", quantity_used: "" }
            }
            onSubmit={handleSubmit}
            onCancel={() => setModalOpen(false)}
            submitLabel={editingRow ? "Save changes" : "Log usage"}
          />
        </Modal>
      )}
    </div>
  );
}