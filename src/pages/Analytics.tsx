import { useEffect } from "react";
import {
  ComposedChart, Area, Line, BarChart, Bar, Cell, PieChart, Pie,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Banknote, TrendingUp, Package, Award } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchAnalytics } from "../features/analytics/analyticsSlice";
import PageHeader from "../components/common/PageHeader";
import "./Analytics.css";

const money = (n: number) => `Rs. ${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
const tooltipFmt = (value: unknown) => (typeof value === "number" ? money(value) : String(value));

const STATUS_COLORS: Record<string, string> = {
  Pending: "#F5A623",
  "In Progress": "#2F6FED",
  Completed: "#22C55E",
};
const FALLBACK_COLOR = "#94A3B8";
const PART_COLORS = ["#2F6FED", "#F5A623", "#14B8A6", "#E5484D", "#8B5CF6"];
const ROLE_COLORS: Record<string, string> = {
  Mechanic: "role-badge--blue",
  Supervisor: "role-badge--amber",
};

export default function Analytics() {
  const dispatch = useAppDispatch();
  const { data, status, error } = useAppSelector((s) => s.analytics);

  useEffect(() => {
    dispatch(fetchAnalytics());
  }, [dispatch]);

  if (status === "loading" && !data) {
    return (
      <div>
        <PageHeader title="Analytics" subtitle="Revenue trends, top parts, and team performance." />
        <p className="analytics__loading">Loading analytics…</p>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div>
        <PageHeader title="Analytics" subtitle="Revenue trends, top parts, and team performance." />
        <div className="dashboard__error">Couldn't load analytics: {error}</div>
      </div>
    );
  }

  if (!data) return null;

  const totalRevenue6mo = data.monthly_revenue.reduce((sum, m) => sum + m.total_revenue, 0);
  const bestMonth = data.monthly_revenue.length
    ? data.monthly_revenue.reduce((max, m) => (m.total_revenue > max.total_revenue ? m : max))
    : null;
  const topPart = data.top_parts[0] ?? null;
  const topEmployee = data.employee_performance[0] ?? null;
  const totalServices = data.status_breakdown.reduce((sum, s) => sum + s.count, 0);
  const maxEmployeeRevenue = Math.max(1, ...data.employee_performance.map((e) => e.total_revenue));

  return (
    <div className="analytics">
      <PageHeader title="Analytics" subtitle="Revenue trends, top parts, and team performance." />

      {/* KPI strip — the at-a-glance gauge cluster */}
      <div className="kpi-strip">
        <div className="kpi-card kpi-card--blue">
          <div className="kpi-card__icon"><Banknote size={20} /></div>
          <div>
            <div className="kpi-card__value mono">{money(totalRevenue6mo)}</div>
            <div className="kpi-card__label">Revenue, last 6 months</div>
          </div>
        </div>
        <div className="kpi-card kpi-card--green">
          <div className="kpi-card__icon"><TrendingUp size={20} /></div>
          <div>
            <div className="kpi-card__value mono">{bestMonth ? money(bestMonth.total_revenue) : "—"}</div>
            <div className="kpi-card__label">Best month{bestMonth ? ` · ${bestMonth.label}` : ""}</div>
          </div>
        </div>
        <div className="kpi-card kpi-card--amber">
          <div className="kpi-card__icon"><Package size={20} /></div>
          <div>
            <div className="kpi-card__value mono">{topPart ? money(topPart.revenue) : "—"}</div>
            <div className="kpi-card__label">Top part{topPart ? ` · ${topPart.part_name}` : ""}</div>
          </div>
        </div>
        <div className="kpi-card kpi-card--teal">
          <div className="kpi-card__icon"><Award size={20} /></div>
          <div>
            <div className="kpi-card__value mono">{topEmployee ? money(topEmployee.total_revenue) : "—"}</div>
            <div className="kpi-card__label">Top performer{topEmployee ? ` · ${topEmployee.full_name}` : ""}</div>
          </div>
        </div>
      </div>

      <div className="panel analytics__panel panel--accent-blue">
        <span className="panel__eyebrow">Revenue</span>
        <h3 className="panel__title">Labor + parts, last 6 months</h3>
        <ResponsiveContainer width="100%" height={280}>
          <ComposedChart data={data.monthly_revenue}>
            <defs>
              <linearGradient id="laborFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2F6FED" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#2F6FED" stopOpacity={0.03} />
              </linearGradient>
              <linearGradient id="partsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5A623" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#F5A623" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="label" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
            <Tooltip formatter={tooltipFmt} />
            <Area type="monotone" dataKey="labor_revenue" name="Labor" stackId="rev" stroke="#2F6FED" strokeWidth={2} fill="url(#laborFill)" />
            <Area type="monotone" dataKey="parts_revenue" name="Parts" stackId="rev" stroke="#F5A623" strokeWidth={2} fill="url(#partsFill)" />
            <Line type="monotone" dataKey="total_revenue" name="Total" stroke="#1A2332" strokeWidth={2} strokeDasharray="4 3" dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="analytics__row">
        <div className="panel analytics__panel panel--accent-amber">
          <span className="panel__eyebrow">Inventory</span>
          <h3 className="panel__title">Top 5 parts by revenue</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.top_parts} layout="vertical" margin={{ left: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis type="number" tick={{ fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
              <YAxis type="category" dataKey="part_name" tick={{ fontSize: 12 }} width={110} />
              <Tooltip formatter={tooltipFmt} />
              <Bar dataKey="revenue" name="Revenue" radius={[0, 6, 6, 0]}>
                {data.top_parts.map((entry, i) => (
                  <Cell key={entry.part_id} fill={PART_COLORS[i % PART_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel analytics__panel panel--accent-teal">
          <span className="panel__eyebrow">Workflow</span>
          <h3 className="panel__title">Service status</h3>
          <div className="donut-wrap">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={data.status_breakdown}
                  dataKey="count"
                  nameKey="status"
                  innerRadius={62}
                  outerRadius={88}
                  paddingAngle={3}
                >
                  {data.status_breakdown.map((entry) => (
                    <Cell key={entry.status} fill={STATUS_COLORS[entry.status] ?? FALLBACK_COLOR} stroke="none" />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-center">
              <span className="donut-center__value mono">{totalServices}</span>
              <span className="donut-center__label">Services</span>
            </div>
          </div>
          <ul className="donut-legend">
            {data.status_breakdown.map((s) => (
              <li key={s.status}>
                <span className="donut-legend__dot" style={{ background: STATUS_COLORS[s.status] ?? FALLBACK_COLOR }} />
                {s.status}
                <span className="donut-legend__count mono">{s.count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="panel analytics__panel panel--accent-green">
        <span className="panel__eyebrow">Team</span>
        <h3 className="panel__title">Employee performance</h3>
        <table className="analytics__table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Services</th>
              <th>Revenue generated</th>
            </tr>
          </thead>
          <tbody>
            {data.employee_performance.map((e) => (
              <tr key={e.employee_id}>
                <td>{e.full_name}</td>
                <td>
                  <span className={`role-badge ${ROLE_COLORS[e.role] ?? "role-badge--teal"}`}>{e.role}</span>
                </td>
                <td className="mono">{e.services_count}</td>
                <td>
                  <div className="revenue-cell">
                    <span className="mono">{money(e.total_revenue)}</span>
                    <div className="revenue-bar">
                      <div
                        className="revenue-bar__fill"
                        style={{ width: `${(e.total_revenue / maxEmployeeRevenue) * 100}%` }}
                      />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}