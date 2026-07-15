export default function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "Completed"
      ? "badge badge--completed"
      : status === "In Progress"
      ? "badge badge--progress"
      : "badge badge--pending";

  return <span className={cls}>{status}</span>;
}