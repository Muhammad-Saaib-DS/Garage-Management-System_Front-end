import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Download, Printer, Save } from "lucide-react";
import apiClient from "../api/apiClient";
import PageHeader from "../components/common/PageHeader";
import type { InvoiceData } from "../types";
import "./InvoicePage.css";

const money = (n: number) => `Rs. ${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

export default function InvoicePage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [pdfBusy, setPdfBusy] = useState<"download" | "print" | null>(null);

  const [taxPercent, setTaxPercent] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("Cash");

  useEffect(() => {
    if (!serviceId) return;
    apiClient
      .get(`/invoices/${serviceId}/data`)
      .then((res) => {
        const data = res.data as InvoiceData;
        setInvoice(data);
        setTaxPercent(Number(data.service.tax_percent) || 0);
        setDiscount(Number(data.service.discount_amount) || 0);
        setPaymentMethod(data.service.payment_method || "Cash");
      })
      .catch((err) => setError(err.response?.data?.message || "Failed to load invoice"))
      .finally(() => setLoading(false));
  }, [serviceId]);

  const partsSubtotal =
    invoice?.parts.reduce((sum, p) => sum + Number(p.unit_price) * Number(p.quantity_used), 0) ?? 0;
  const laborCost = Number(invoice?.service.labor_cost) || 0;
  const subtotal = partsSubtotal + laborCost;
  const taxAmount = subtotal * (taxPercent / 100);
  const grandTotal = subtotal + taxAmount - discount;

  const saveDetails = async () => {
    if (!serviceId) return;
    setSaving(true);
    try {
      await apiClient.patch(`/invoices/${serviceId}`, {
        tax_percent: taxPercent,
        discount_amount: discount,
        payment_method: paymentMethod,
      });
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to save invoice details");
    } finally {
      setSaving(false);
    }
  };

  const fetchPdfBlob = async () => {
    const res = await apiClient.get(`/invoices/${serviceId}/pdf`, { responseType: "blob" });
    return new Blob([res.data], { type: "application/pdf" });
  };

  const handleDownload = async () => {
    if (!serviceId) return;
    setPdfBusy("download");
    try {
      await saveDetails();
      const blob = await fetchPdfBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `invoice-${serviceId}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to generate PDF");
    } finally {
      setPdfBusy(null);
    }
  };

  const handlePrint = async () => {
    if (!serviceId) return;
    setPdfBusy("print");
    try {
      await saveDetails();
      const blob = await fetchPdfBlob();
      const url = URL.createObjectURL(blob);
      const win = window.open(url, "_blank");
      // Browser's native PDF viewer handles printing; trigger it once loaded.
      win?.addEventListener("load", () => win.print());
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to generate PDF");
    } finally {
      setPdfBusy(null);
    }
  };

  if (loading) return <p className="invoice__loading">Loading invoice…</p>;
  if (error && !invoice) return <div className="dashboard__error">{error}</div>;
  if (!invoice) return null;

  const { service, parts } = invoice;

  return (
    <div>
      <PageHeader
        title={`Invoice — Service #${service.service_id}`}
        subtitle={`${service.make} ${service.model} · ${service.owner_name}`}
        action={
          <Link to="/services" className="btn btn--secondary">
            Back to services
          </Link>
        }
      />

      {error && <div className="dashboard__error">{error}</div>}

      <div className="panel invoice__form">
        <h3 className="panel__title">Invoice details</h3>
        <div className="invoice__form-grid">
          <label>
            Tax %
            <input
              type="number"
              min={0}
              max={100}
              step={0.5}
              value={taxPercent}
              onChange={(e) => setTaxPercent(Number(e.target.value))}
            />
          </label>
          <label>
            Discount (Rs.)
            <input
              type="number"
              min={0}
              step={1}
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value))}
            />
          </label>
          <label>
            Payment method
            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
              <option value="Cash">Cash</option>
              <option value="Card">Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </label>
        </div>
        <button className="btn btn--secondary" onClick={saveDetails} disabled={saving}>
          <Save size={14} /> {saving ? "Saving…" : "Save details"}
        </button>
      </div>

      <div className="panel invoice__preview">
        <h3 className="panel__title">Preview</h3>
        <table className="analytics__table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Unit price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((p, i) => (
              <tr key={i}>
                <td>{p.part_name}</td>
                <td className="mono">{p.quantity_used}</td>
                <td className="mono">{money(Number(p.unit_price))}</td>
                <td className="mono">{money(Number(p.unit_price) * Number(p.quantity_used))}</td>
              </tr>
            ))}
            <tr>
              <td>Labor</td>
              <td className="mono">1</td>
              <td className="mono">{money(laborCost)}</td>
              <td className="mono">{money(laborCost)}</td>
            </tr>
          </tbody>
        </table>

        <div className="invoice__totals">
          <div><span>Subtotal</span><span className="mono">{money(subtotal)}</span></div>
          <div><span>Tax ({taxPercent}%)</span><span className="mono">{money(taxAmount)}</span></div>
          <div className="invoice__totals-discount"><span>Discount</span><span className="mono">- {money(discount)}</span></div>
          <div className="invoice__totals-grand"><span>Grand total</span><span className="mono">{money(grandTotal)}</span></div>
        </div>

        <div className="invoice__actions">
          <button className="btn btn--primary" onClick={handleDownload} disabled={pdfBusy !== null}>
            <Download size={14} /> {pdfBusy === "download" ? "Generating…" : "Download PDF"}
          </button>
          <button className="btn btn--secondary" onClick={handlePrint} disabled={pdfBusy !== null}>
            <Printer size={14} /> {pdfBusy === "print" ? "Generating…" : "Print invoice"}
          </button>
        </div>
      </div>
    </div>
  );
}