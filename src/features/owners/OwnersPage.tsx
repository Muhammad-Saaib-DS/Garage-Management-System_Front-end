import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchOwners, createOwner, updateOwner, deleteOwner } from "./ownersSlice";
import type { Owner } from "../../types";
import PageHeader from "../../components/common/PageHeader";
import DataTable, { type Column } from "../../components/common/DataTable";
import Modal from "../../components/common/Modal";
import EntityForm, { type FieldConfig } from "../../components/common/EntityForm";

const FIELDS: FieldConfig[] = [
  { name: "full_name", label: "Full name", type: "text", required: true },
  { name: "phone", label: "Phone", type: "text", required: true },
  { name: "email", label: "Email", type: "text" },
  { name: "address", label: "Address", type: "textarea" },
];

export default function OwnersPage() {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.owners);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingOwner, setEditingOwner] = useState<Owner | null>(null);

  useEffect(() => {
    dispatch(fetchOwners());
  }, [dispatch]);

  const openAddModal = () => {
    setEditingOwner(null);
    setModalOpen(true);
  };

  const openEditModal = (owner: Owner) => {
    setEditingOwner(owner);
    setModalOpen(true);
  };

  const handleSubmit = async (values: Record<string, any>) => {
    if (editingOwner) {
      await dispatch(updateOwner({ id: editingOwner.owner_id, payload: values })).unwrap();
    } else {
      await dispatch(createOwner(values)).unwrap();
    }
    setModalOpen(false);
  };

  const handleDelete = (owner: Owner) => {
    if (confirm(`Delete owner "${owner.full_name}"? This also removes their vehicles.`)) {
      dispatch(deleteOwner(owner.owner_id));
    }
  };

  const columns: Column<Owner>[] = [
    { header: "ID", render: (o) => o.owner_id, mono: true },
    { header: "Name", render: (o) => o.full_name },
    { header: "Phone", render: (o) => o.phone, mono: true },
    { header: "Email", render: (o) => o.email || "—" },
    { header: "Address", render: (o) => o.address || "—" },
  ];

  return (
    <div>
      <PageHeader
        title="Owners"
        subtitle="Customers who bring vehicles in for service."
        action={
          <button className="btn btn--primary" onClick={openAddModal}>
            + Add owner
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={items}
        loading={status === "loading"}
        emptyMessage="No owners yet. Add your first one to get started."
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {modalOpen && (
        <Modal title={editingOwner ? "Edit owner" : "Add owner"} onClose={() => setModalOpen(false)}>
          <EntityForm
            fields={FIELDS}
            initialValues={
              editingOwner ?? { full_name: "", phone: "", email: "", address: "" }
            }
            onSubmit={handleSubmit}
            onCancel={() => setModalOpen(false)}
            submitLabel={editingOwner ? "Save changes" : "Add owner"}
          />
        </Modal>
      )}
    </div>
  );
}