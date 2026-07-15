import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchParts, createPart, updatePart, deletePart } from "./partsSlice";
import type { Part } from "../../types";
import PageHeader from "../../components/common/PageHeader";
import DataTable, { type Column } from "../../components/common/DataTable";
import Modal from "../../components/common/Modal";
import EntityForm, { type FieldConfig } from "../../components/common/EntityForm";

const FIELDS: FieldConfig[] = [
  { name: "part_name", label: "Part name", type: "text", required: true },
  { name: "unit_price", label: "Unit price (PKR)", type: "number", step: "0.01", required: true },
  { name: "quantity_in_stock", label: "Quantity in stock", type: "number", required: true },
  { name: "supplier", label: "Supplier", type: "text" },
];

const LOW_STOCK_THRESHOLD = 20;

export default function PartsPage() {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.parts);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPart, setEditingPart] = useState<Part | null>(null);

  useEffect(() => {
    dispatch(fetchParts());
  }, [dispatch]);

  const openAddModal = () => {
    setEditingPart(null);
    setModalOpen(true);
  };

  const openEditModal = (part: Part) => {
    setEditingPart(part);
    setModalOpen(true);
  };

  const handleSubmit = async (values: Record<string, any>) => {
    const payload = {
      ...values,
      unit_price: Number(values.unit_price),
      quantity_in_stock: Number(values.quantity_in_stock),
    };
    if (editingPart) {
      await dispatch(updatePart({ id: editingPart.part_id, payload })).unwrap();
    } else {
      await dispatch(createPart(payload)).unwrap();
    }
    setModalOpen(false);
  };

  const handleDelete = (part: Part) => {
    if (confirm(`Delete part "${part.part_name}"?`)) {
      dispatch(deletePart(part.part_id));
    }
  };

  const columns: Column<Part>[] = [
    { header: "ID", render: (p) => p.part_id, mono: true },
    { header: "Part name", render: (p) => p.part_name },
    { header: "Unit price", render: (p) => `Rs. ${Number(p.unit_price).toLocaleString()}`, mono: true },
    {
      header: "In stock",
      render: (p) => (
        <span className={p.quantity_in_stock < LOW_STOCK_THRESHOLD ? "badge badge--pending" : undefined}>
          {p.quantity_in_stock}
        </span>
      ),
      mono: true,
    },
    { header: "Supplier", render: (p) => p.supplier || "—" },
  ];

  return (
    <div>
      <PageHeader
        title="Parts"
        subtitle="Spare parts inventory. Low stock (under 20) is flagged."
        action={
          <button className="btn btn--primary" onClick={openAddModal}>
            + Add part
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={items}
        loading={status === "loading"}
        emptyMessage="No parts in inventory yet."
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {modalOpen && (
        <Modal title={editingPart ? "Edit part" : "Add part"} onClose={() => setModalOpen(false)}>
          <EntityForm
            fields={FIELDS}
            initialValues={
              editingPart ?? { part_name: "", unit_price: "", quantity_in_stock: "", supplier: "" }
            }
            onSubmit={handleSubmit}
            onCancel={() => setModalOpen(false)}
            submitLabel={editingPart ? "Save changes" : "Add part"}
          />
        </Modal>
      )}
    </div>
  );
}