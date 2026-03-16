import React from "react";
import { formatCurrency } from "../utils/gst.js";

export default function InvoicePreview({ data, items, totals }) {
  const seller = data?.seller || {};
  const buyer = data?.buyer || {};
  const invoice = data?.invoice || {};

  return (
    <div
      id="invoice-preview"
      className="invoice-sheet mx-auto w-full rounded-2xl border border-slate-100 bg-white p-6 text-slate-900 shadow-soft sm:p-10"
    >
        <div className="flex items-start justify-between border-b border-slate-100 pb-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tax Invoice</p>
            <h2 className="text-2xl font-extrabold">{seller.businessName || "Your Business"}</h2>
            <p className="text-sm text-slate-600">GSTIN: {seller.gstin || "-"}</p>
            <p className="text-sm text-slate-600">{seller.address || "Business address"}</p>
          </div>
          <div className="text-right">
            {seller.logo ? (
              <img src={seller.logo} alt="logo" className="h-16 w-16 rounded-lg object-cover" />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-slate-100 text-xs text-slate-400">
                Logo
              </div>
            )}
            <div className="mt-4 text-xs text-slate-500">
              <p>Invoice No: <span className="font-semibold text-slate-700">{invoice.invoiceNumber || "-"}</span></p>
              <p>Date: <span className="font-semibold text-slate-700">{invoice.invoiceDate || "-"}</span></p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-100 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Bill To</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">{buyer.buyerName || "Buyer Name"}</h3>
            <p className="text-sm text-slate-600">{buyer.businessName || "Business"}</p>
            <p className="text-sm text-slate-600">GSTIN: {buyer.gstin || "-"}</p>
            <p className="text-sm text-slate-600">{buyer.address || "Address"}</p>
          </div>
          <div className="rounded-xl border border-slate-100 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Payment</p>
            <p className="mt-2 text-sm text-slate-600">Method: <span className="font-semibold text-slate-800">{invoice.paymentMethod || "-"}</span></p>
            <p className="text-sm text-slate-600">Place of Supply: {buyer.placeOfSupply || "-"}</p>
            <p className="text-sm text-slate-600">Seller State: {seller.state || "-"}</p>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-slate-100">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Item</th>
                <th className="px-4 py-3 text-left">HSN</th>
                <th className="px-4 py-3 text-right">Qty</th>
                <th className="px-4 py-3 text-right">Rate</th>
                <th className="px-4 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td className="px-4 py-4 text-center text-slate-400" colSpan={5}>
                    Add items to preview invoice.
                  </td>
                </tr>
              ) : (
                items.map((item, index) => (
                  <tr key={`${item.name}-${index}`} className="border-t border-slate-100">
                    <td className="px-4 py-3">{item.name || "-"}</td>
                    <td className="px-4 py-3">{item.hsn || "-"}</td>
                    <td className="px-4 py-3 text-right">{item.qty || 0}</td>
                    <td className="px-4 py-3 text-right">{formatCurrency(item.price)}</td>
                    <td className="px-4 py-3 text-right font-semibold">{formatCurrency(item.total)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-xl border border-slate-100 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Notes</p>
            <p className="mt-2 text-sm text-slate-600">
              Thank you for your business. Please make payment within the due date.
            </p>
          </div>
          <div className="rounded-xl border border-slate-100 p-4">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-800">{formatCurrency(totals.subtotal)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
              <span>CGST (2.5%)</span>
              <span className="font-semibold text-slate-800">{formatCurrency(totals.cgst)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
              <span>SGST (2.5%)</span>
              <span className="font-semibold text-slate-800">{formatCurrency(totals.sgst)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
              <span>IGST (5%)</span>
              <span className="font-semibold text-slate-800">{formatCurrency(totals.igst)}</span>
            </div>
            <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-base font-semibold text-slate-900">
              <span>Grand Total</span>
              <span>{formatCurrency(totals.grandTotal)}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Authorized Signature</p>
            <div className="mt-8 h-10 w-40 border-b border-slate-300" />
          </div>
          <div className="text-right text-xs text-slate-500">
            <p>Powered by Vyaprix</p>
            <p>GST compliant invoice</p>
          </div>
        </div>
    </div>
  );
}
