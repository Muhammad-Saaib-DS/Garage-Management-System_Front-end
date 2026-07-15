import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  fetchServiceRequests,
  updateServiceRequest,
  deleteServiceRequest,
} from "./serviceRequestsSlice";
import type { ServiceRequest } from "../../types";
import PageHeader from "../../components/common/PageHeader";
import DataTable, { type Column } from "../../components/common/DataTable";
import Modal from "../../components/common/Modal";
import EntityForm, { type FieldConfig } from "../../components/common/EntityForm";

const STATUS_FIELDS: FieldConfig[] = [
  {
    name: "status",
    label: "Status",
    type: "select",
    required: true,
    options: [
      { value: "New", label: "New" },
      { value: "Contacted", label: "Contacted" },
      { value: "Scheduled", label: "Scheduled" },
      { value: "Closed", label: "Closed" },
    ],
  },
];

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "Closed"
      ? "badge badge--closed"
      : status === "Scheduled"
      ? "badge badge--scheduled"
      : status === "Contacted"
      ? "badge badge--contacted"
      : "badge badge--new";
  return <span className={cls}>{status}</span>;
}

export default function ServiceRequestsPage() {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.serviceRequests);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRequest, setEditingRequest] = useState<ServiceRequest | null>(null);

  useEffect(() => {
    dispatch(fetchServiceRequests());
  }, [dispatch]);

  const openEditModal = (request: ServiceRequest) => {
    setEditingRequest(request);
    setModalOpen(true);
  };

  const handleSubmit = async (values: Record<string, any>) => {
    if (!editingRequest) return;
    await dispatch(
      updateServiceRequest({ id: editingRequest.request_id, payload: { status: values.status } })
    ).unwrap();
    setModalOpen(false);
  };

  const handleDelete = (request: ServiceRequest) => {
    if (confirm(`Remove the request from "${request.full_name}"?`)) {
      dispatch(deleteServiceRequest(request.request_id));
    }
  };

  const newCount = items.filter((r) => r.status === "New").length;

  const columns: Column<ServiceRequest>[] = [
    { header: "ID", render: (r) => r.request_id, mono: true },
    { header: "Name", render: (r) => r.full_name },
    { header: "Phone", render: (r) => r.phone, mono: true },
    { header: "Message", render: (r) => r.message || "—" },
    { header: "Submitted", render: (r) => new Date(r.created_at).toLocaleString(), mono: true },
    { header: "Status", render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Booking Requests"
        subtitle={
          newCount > 0
            ? `${newCount} new request${newCount > 1 ? "s" : ""} from the public site awaiting review.`
            : "Inquiries submitted through the public site's contact form."
        }
      />

      <DataTable
        columns={columns}
        data={items}
        loading={status === "loading"}
        emptyMessage="No booking requests yet."
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {modalOpen && editingRequest && (
        <Modal title={`Update status — ${editingRequest.full_name}`} onClose={() => setModalOpen(false)}>
          <EntityForm
            fields={STATUS_FIELDS}
            initialValues={{ status: editingRequest.status }}
            onSubmit={handleSubmit}
            onCancel={() => setModalOpen(false)}
            submitLabel="Save status"
          />
        </Modal>
      )}
    </div>
  );
}