import React, { useState } from "react";
import { useWatch } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card.jsx";
import { Input } from "../components/ui/input.jsx";
import { Label } from "../components/ui/label.jsx";
import { Select } from "../components/ui/select.jsx";
import { Button } from "../components/ui/button.jsx";
import ProductTable from "./ProductTable.jsx";
import { INDIA_STATES } from "../utils/states.js";
import { Modal } from "../components/ui/modal.jsx";

export default function InvoiceForm({ methods, fieldArray, customers, products, setValue, invoiceLocked }) {
  const { register, control } = methods;
  const watchBuyer = useWatch({ control, name: "buyer" });
  const [itemModalOpen, setItemModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [selectedQty, setSelectedQty] = useState("");

  const handleCustomerSelect = (event) => {
    const customer = customers.find(
      (c) => (c._id || c.id) === event.target.value
    );
    if (!customer) return;
    setValue("buyer.buyerName", customer.name);
    setValue("buyer.businessName", customer.businessName);
    setValue("buyer.gstin", customer.gstin);
    setValue("buyer.address", customer.address);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Seller details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Business Name</Label>
            <Input {...register("seller.businessName")} placeholder="Your business" />
          </div>
          <div className="space-y-2">
            <Label>GSTIN</Label>
            <Input {...register("seller.gstin")} placeholder="27AAACN1234F1Z5" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Address</Label>
            <Input {...register("seller.address")} placeholder="Street, City, State" />
          </div>
          <div className="space-y-2">
            <Label>Phone</Label>
            <Input {...register("seller.phone")} placeholder="+91 98765 43210" />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input {...register("seller.email")} placeholder="billing@company.com" />
          </div>
          <div className="space-y-2">
            <Label>Seller State</Label>
            <Select {...register("seller.state")}>
              {INDIA_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Logo URL</Label>
            <Input {...register("seller.logo")} placeholder="https://logo-url" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Buyer details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <Label>Saved customer</Label>
            <Select onChange={handleCustomerSelect} value="">
              <option value="">Select customer</option>
              {customers.map((customer) => (
                <option key={customer._id || customer.id} value={customer._id || customer.id}>
                  {customer.name} • {customer.businessName}
                </option>
              ))}
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Buyer Name</Label>
            <Input {...register("buyer.buyerName", { required: true })} placeholder="Buyer name" />
          </div>
          <div className="space-y-2">
            <Label>Business Name</Label>
            <Input {...register("buyer.businessName", { required: true })} placeholder="Buyer business" />
          </div>
          <div className="space-y-2">
            <Label>GSTIN</Label>
            <Input {...register("buyer.gstin")} placeholder="07AAACN1234F1Z7" />
          </div>
          <div className="space-y-2">
            <Label>Address</Label>
            <Input {...register("buyer.address")} placeholder="Address" />
          </div>
          <div className="space-y-2">
            <Label>Place of Supply</Label>
            <Select {...register("buyer.placeOfSupply", { required: true })}>
              <option value="">Select state</option>
              {INDIA_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoice details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label>Invoice Number</Label>
            <Input {...register("invoice.invoiceNumber")} readOnly={invoiceLocked} />
            {invoiceLocked && (
              <p className="text-xs text-slate-400">Invoice number locked after saving.</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Invoice Date</Label>
            <Input type="date" {...register("invoice.invoiceDate")} />
          </div>
          <div className="space-y-2">
            <Label>Payment Method</Label>
            <Select {...register("invoice.paymentMethod")}> 
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <CardTitle>Products & services</CardTitle>
          <Button
            type="button"
            variant="outline"
            onClick={() => setItemModalOpen(true)}
          >
            Add item
          </Button>
        </CardHeader>
        <CardContent>
          <ProductTable
            control={control}
            register={register}
            fields={fieldArray.fields}
            remove={fieldArray.remove}
            watchBuyer={watchBuyer}
          />
        </CardContent>
      </Card>

      <Modal
        open={itemModalOpen}
        title="Add item"
        onClose={() => setItemModalOpen(false)}
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Select product</Label>
            <Select
              value={selectedProductId}
              onChange={(event) => setSelectedProductId(event.target.value)}
            >
              <option value="">Choose product</option>
              {products.map((product) => (
                <option key={product._id || product.id} value={product._id || product.id}>
                  {product.name}
                </option>
              ))}
            </Select>
            {!selectedProductId && (
              <p className="text-xs text-slate-400">Select a product to continue.</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Quantity</Label>
            <Input
              type="number"
              min="1"
              step="1"
              placeholder="Enter quantity"
              value={selectedQty}
              onChange={(event) => {
                const value = event.target.value;
                if (value === "") {
                  setSelectedQty("");
                  return;
                }
                const num = Number(value);
                if (Number.isNaN(num) || num < 1) return;
                setSelectedQty(value);
              }}
            />
          </div>
          <Button
            type="button"
            className="w-full"
            onClick={() => {
              const product = products.find(
                (p) => (p._id || p.id) === selectedProductId
              );
              if (!product) return;
              const qty = Number(selectedQty);
              if (!Number.isFinite(qty) || qty < 1) return;
              fieldArray.append({
                name: product.name,
                hsn: product.hsn,
                qty,
                price: Number(product.price || 0)
              });
              setSelectedProductId("");
              setSelectedQty("");
              setItemModalOpen(false);
            }}
          >
            Add item
          </Button>
        </div>
      </Modal>
    </div>
  );
}
