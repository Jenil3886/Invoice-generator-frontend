import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card.jsx";
import { Button } from "../components/ui/button.jsx";
import InvoicePreview from "../invoice/InvoicePreview.jsx";
import DownloadPdfButton from "../invoice/DownloadPdfButton.jsx";
import { invoiceApi } from "../services/api.js";
import { useStore } from "../store/useStore.js";

export default function InvoiceViewPage() {
  const { id } = useParams();
  const settings = useStore((state) => state.settings);
  const invoices = useStore((state) => state.invoices);
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const local = invoices.find((inv) => (inv._id || inv.id) === id);
    if (local) {
      setInvoice(local);
      setLoading(false);
      return;
    }

    const load = async () => {
      try {
        const data = await invoiceApi.get(id);
        if (!mounted) return;
        setInvoice(data);
      } catch (err) {
        console.error("Failed to load invoice", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [id, invoices]);

  if (loading) {
    return <div className="text-sm text-slate-500">Loading invoice...</div>;
  }

  if (!invoice) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-slate-500">Invoice not found.</p>
        <Link to="/invoices" className="text-sm font-semibold text-brand-600">
          Back to history
        </Link>
      </div>
    );
  }

  const buyer = invoice.buyer || {
    buyerName: invoice.buyerName || "",
    businessName: invoice.businessName || ""
  };
  const invoiceData = {
    seller: invoice.seller || settings,
    buyer: buyer,
    invoice: {
      invoiceNumber: invoice.invoiceNumber,
      invoiceDate: invoice.invoiceDate,
      paymentMethod: invoice.paymentMethod
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Invoice {invoice.invoiceNumber}</CardTitle>
            <p className="text-sm text-slate-500">Preview and download your GST invoice.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <DownloadPdfButton invoiceNumber={invoice.invoiceNumber} targetId="invoice-view-preview" />
            <Button variant="outline" className="no-print" onClick={() => window.print()}>
              Print Invoice
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-100 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Buyer details</p>
              <div className="mt-3 space-y-1 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">{buyer.buyerName || "-"}</p>
                <p>{buyer.businessName || "-"}</p>
                <p>GSTIN: {buyer.gstin || "-"}</p>
                <p>Address: {buyer.address || "-"}</p>
                <p>Place of Supply: {buyer.placeOfSupply || "-"}</p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-100 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Seller details</p>
              <div className="mt-3 space-y-1 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">{invoice.seller?.businessName || settings.businessName || "-"}</p>
                <p>GSTIN: {invoice.seller?.gstin || settings.gstin || "-"}</p>
                <p>Address: {invoice.seller?.address || settings.address || "-"}</p>
                <p>Phone: {invoice.seller?.phone || settings.phone || "-"}</p>
                <p>Email: {invoice.seller?.email || settings.email || "-"}</p>
              </div>
            </div>
          </div>
          <div id="invoice-view-preview">
            <InvoicePreview data={invoiceData} items={invoice.items || []} totals={invoice} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
