import { useEffect, useCallback, useState } from "react";
import {
  Users,
  UserCog,
  Car,
  Package,
  Wrench,
  Clock,
  Loader2,
  CheckCircle2,
  Banknote,
  CalendarDays,
  TrendingUp,
  AlertTriangle,
  XCircle,
  Inbox,
  RefreshCw,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchDashboardStats } from "../features/stats/statsSlice";
import PageHeader from "../components/common/PageHeader";
import StatCardSkeleton from "../components/common/Skeleton";
import "./Dashboard.css";

const AUTO_REFRESH_MS = 30_000; // poll every 30s so numbers stay current without a manual reload

const money = (n: number) => `Rs. ${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const { data, status, error, lastUpdated } = useAppSelector((s) => s.stats);
  const [secondsAgo, setSecondsAgo] = useState(0);

  const refresh = useCallback(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, AUTO_REFRESH_MS);
    return () => clearInterval(interval);
  }, [refresh]);

  // Small "updated Xs ago" ticker, purely cosmetic
  useEffect(() => {
    if (!lastUpdated) return;
    const tick = setInterval(() => {
      setSecondsAgo(Math.floor((Date.now() - lastUpdated) / 1000));
    }, 1000);
    return () => clearInterval(tick);
  }, [lastUpdated]);

  const cards = data
    ? [
        { icon: Users, color: "blue", label: "Owners", value: data.total_owners },
        { icon: UserCog, color: "purple", label: "Employees", value: data.total_employees },
        { icon: Car, color: "teal", label: "Vehicles", value: data.total_vehicles },
        { icon: Package, color: "coral", label: "Parts in inventory", value: data.total_parts },
        { icon: Wrench, color: "blue", label: "Total services logged", value: data.total_services },
        { icon: Clock, color: "amber", label: "Pending services", value: data.pending_services },
        { icon: Loader2, color: "purple", label: "In progress", value: data.in_progress_services },
        { icon: CheckCircle2, color: "green", label: "Completed services", value: data.completed_services },
        { icon: Inbox, color: "amber", label: "New booking requests", value: data.new_booking_requests },
        { icon: AlertTriangle, color: "amber", label: "Low stock parts", value: data.low_stock_parts },
        { icon: XCircle, color: "coral", label: "Out of stock parts", value: data.out_of_stock_parts },
        { icon: Banknote, color: "green", label: "Total revenue", value: money(data.total_revenue) },
        { icon: CalendarDays, color: "blue", label: "Revenue this month", value: money(data.monthly_revenue) },
        { icon: TrendingUp, color: "teal", label: "Revenue today", value: money(data.today_revenue) },
      ]
    : [];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your garage's current activity."
        action={
          <button className="btn btn--secondary dashboard__refresh" onClick={refresh}>
            <RefreshCw size={14} className={status === "loading" ? "spin" : undefined} />
            {lastUpdated ? `Updated ${secondsAgo}s ago` : "Refresh"}
          </button>
        }
      />

      {error && !data && (
        <div className="dashboard__error">Couldn't load dashboard stats: {error}</div>
      )}

      <div className="stat-grid">
        {status === "loading" && !data
          ? Array.from({ length: 14 }).map((_, i) => <StatCardSkeleton key={i} />)
          : cards.map((c) => {
              const Icon = c.icon;
              return (
                <div className="stat-card" key={c.label}>
                  <div className={`stat-card__icon stat-card__icon--${c.color}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="stat-card__value mono">{c.value}</div>
                    <div className="stat-card__label">{c.label}</div>
                  </div>
                </div>
              );
            })}
      </div>

      {data && (
        <div className="panel">
          <h3 className="panel__title">Low stock parts</h3>
          {data.low_stock_items.length === 0 ? (
            <p className="panel__empty">All parts are sufficiently stocked.</p>
          ) : (
            <ul className="panel__list">
              {data.low_stock_items.map((item) => (
                <li key={item.part_id} className="mono">
                  {item.part_name} — {item.quantity_in_stock} left
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}