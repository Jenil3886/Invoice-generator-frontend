import React, { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { motion } from "framer-motion";
import InvoiceForm from "../invoice/InvoiceForm.jsx";
import { Button } from "../components/ui/button.jsx";
import { useStore, generateInvoiceNumber } from "../store/useStore.js";
import { invoiceApi } from "../services/api.js";
import { useNavigate } from "react-router-dom";
import { useToast } from "../components/ui/toast.jsx";

export default function InvoiceCreatePage() {
  const settings = useStore((state) => state.settings);
  const customers = useStore((state) => state.customers);
  const products = useStore((state) => state.products);
  const invoices = useStore((state) => state.invoices);
  const addInvoice = useStore((state) => state.addInvoice);
  const [invoiceLocked, setInvoiceLocked] = useState(false);
  const navigate = useNavigate();
  const { pushToast } = useToast();

  const methods = useForm({
    defaultValues: {
      seller: settings,
      buyer: {
        buyerName: "",
        businessName: "",
        gstin: "",
        address: "",
        placeOfSupply: ""
      },
      invoice: {
        invoiceNumber: generateInvoiceNumber(invoices),
        invoiceDate: new Date().toISOString().slice(0, 10),
        paymentMethod: "UPI"
      },
      items: []
    }
  });

  const { control, handleSubmit, setValue, getValues, reset } = methods;
  const fieldArray = useFieldArray({ control, name: "items" });

  useEffect(() => {
    if (!settings) return;
    const current = getValues();
    reset({
      ...current,
      seller: { ...settings }
    });
  }, [settings, getValues, reset]);

  const onSubmit = async (data) => {
    if (!data.buyer?.buyerName || !data.buyer?.businessName || !data.buyer?.placeOfSupply) {
      pushToast({
        type: "error",
        title: "Buyer details required",
        message: "Please fill buyer name, business name, and place of supply."
      });
      return;
    }
    if (!data.items || data.items.length === 0) {
      pushToast({
        type: "error",
        title: "Add at least one item",
        message: "Invoice must have at least one product/service."
      });
      return;
    }
    const finalItems = (data.items || []).map((item) => ({
      ...item,
      total: Number(item.qty || 0) * Number(item.price || 0)
    }));
    try {
      const saved = await invoiceApi.create({
        invoiceNumber: data.invoice.invoiceNumber,
        invoiceDate: data.invoice.invoiceDate,
        paymentMethod: data.invoice.paymentMethod,
        seller: data.seller,
        buyer: data.buyer,
        items: finalItems
      });
      addInvoice(saved);
      setInvoiceLocked(true);
      pushToast({ title: "Invoice created", message: `Invoice ${saved.invoiceNumber} saved successfully.` });
      navigate(`/invoices/${saved._id || saved.id}`);
    } catch (err) {
      pushToast({ type: "error", title: "Invoice failed", message: err.message || "Failed to create invoice" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Create invoice</h2>
          <p className="text-sm text-slate-500">Fill out details and save to generate invoice.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="no-print" onClick={() => window.history.back()}>
            Cancel
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-1">
        <motion.div
          className="no-print"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <InvoiceForm
              methods={methods}
              fieldArray={fieldArray}
              customers={customers}
              products={products}
              setValue={setValue}
              getValues={getValues}
              invoiceLocked={invoiceLocked}
            />
            <Button type="submit" className="w-full">Save Invoice</Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
