import React, { useMemo, useState } from "react";
import { useStore } from "../store/useStore.js";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card.jsx";
import { Input } from "../components/ui/input.jsx";
import { Button } from "../components/ui/button.jsx";
import { Table, THead, TRow, TH, TD } from "../components/ui/table.jsx";
import { formatCurrency } from "../utils/gst.js";
import { invoiceApi } from "../services/api.js";
import { Link } from "react-router-dom";
import { useToast } from "../components/ui/toast.jsx";
import { ConfirmDialog } from "../components/ui/confirm-dialog.jsx";

export default function HistoryPage() {
  const invoices = useStore((state) => state.invoices);
  const deleteInvoice = useStore((state) => state.deleteInvoice);
  const [search, setSearch] = useState("");
  const { pushToast } = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);

  const getBuyerLabel = (invoice) => {
    if (!invoice) return "-";
    if (invoice.buyerName) return invoice.buyerName;
    const buyer = invoice.buyer || {};
    return buyer.buyerName || buyer.businessName || "-";
  };

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return invoices.filter((inv) =>
      [inv.invoiceNumber, getBuyerLabel(inv)]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [invoices, search]);

  return (
    <div className="space-y-6">
      <ConfirmDialog
        open={confirmOpen}
        title="Delete invoice?"
        message="This action cannot be undone. The invoice will be permanently removed."
        onCancel={() => {
          setConfirmOpen(false);
          setPendingDelete(null);
        }}
        onConfirm={async () => {
          if (!pendingDelete) return;
          try {
            const id = pendingDelete._id || pendingDelete.id;
            await invoiceApi.remove(id);
            deleteInvoice(id);
            pushToast({ title: "Invoice deleted", message: "Invoice removed successfully." });
          } catch (err) {
            pushToast({ type: "error", title: "Delete failed", message: err.message || "Failed to delete invoice" });
          } finally {
            setConfirmOpen(false);
            setPendingDelete(null);
          }
        }}
      />
      <Card>
        <CardHeader>
          <CardTitle>Invoice history</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Search by invoice number or buyer"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <div className="overflow-x-auto">
            <Table>
              <THead>
                <TRow>
                  <TH>Invoice</TH>
                  <TH>Buyer</TH>
                  <TH>Date</TH>
                  <TH className="text-right">Total</TH>
                  <TH>Actions</TH>
                </TRow>
              </THead>
              <tbody>
                {filtered.map((invoice) => (
                  <TRow key={invoice._id || invoice.id}>
                    <TD>{invoice.invoiceNumber}</TD>
                    <TD>{getBuyerLabel(invoice)}</TD>
                    <TD>{invoice.invoiceDate}</TD>
                    <TD className="text-right">{formatCurrency(invoice.grandTotal)}</TD>
                    <TD>
                      <div className="flex gap-2">
                        <Link
                          to={`/invoices/${invoice._id || invoice.id}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition hover:bg-slate-50"
                          title="View invoice"
                          aria-label="View invoice"
                        >
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </Link>
                        <Button
                          type="button"
                          variant="ghost"
                          className="h-9 w-9 rounded-md border border-red-200 p-0 text-red-600 hover:bg-red-50"
                          title="Delete invoice"
                          aria-label="Delete invoice"
                          onClick={() => {
                            setPendingDelete(invoice);
                            setConfirmOpen(true);
                          }}
                        >
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 6h18" />
                            <path d="M8 6V4h8v2" />
                            <path d="M6 6l1 14h10l1-14" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </Button>
                      </div>
                    </TD>
                  </TRow>
                ))}
              </tbody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
