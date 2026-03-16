import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card.jsx";
import { Table, THead, TRow, TH, TD } from "./ui/table.jsx";
import { formatCurrency } from "../utils/gst.js";

export default function RecentInvoices({ invoices }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent invoices</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <THead>
            <TRow>
              <TH>Invoice</TH>
              <TH>Customer</TH>
              <TH>Date</TH>
              <TH className="text-right">Total</TH>
            </TRow>
          </THead>
          <tbody>
            {invoices.length === 0 ? (
              <TRow>
                <TD colSpan={4} className="text-center text-slate-400">
                  No invoices yet.
                </TD>
              </TRow>
            ) : (
              invoices.slice(0, 5).map((invoice) => (
                <TRow key={invoice.id}>
                  <TD>{invoice.invoiceNumber}</TD>
                  <TD>{invoice.buyerName || invoice.buyer?.buyerName || invoice.buyer?.businessName || "-"}</TD>
                  <TD>{invoice.invoiceDate}</TD>
                  <TD className="text-right">{formatCurrency(invoice.grandTotal)}</TD>
                </TRow>
              ))
            )}
          </tbody>
        </Table>
      </CardContent>
    </Card>
  );
}
