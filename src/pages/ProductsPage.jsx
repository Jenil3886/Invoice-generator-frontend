import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useStore } from "../store/useStore.js";
import { productApi } from "../services/api.js";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card.jsx";
import { Input } from "../components/ui/input.jsx";
import { Label } from "../components/ui/label.jsx";
import { Button } from "../components/ui/button.jsx";
import { Table, THead, TRow, TH, TD } from "../components/ui/table.jsx";
import { formatCurrency } from "../utils/gst.js";
import { useToast } from "../components/ui/toast.jsx";
import { Select } from "../components/ui/select.jsx";
import { Modal } from "../components/ui/modal.jsx";

export default function ProductsPage() {
  const products = useStore((state) => state.products);
  const addProduct = useStore((state) => state.addProduct);
  const { register, handleSubmit, reset } = useForm();
  const { pushToast } = useToast();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);

  const onSubmit = async (data) => {
    try {
      const saved = await productApi.create({
        ...data,
        price: Number(data.price || 0)
      });
      addProduct(saved);
      pushToast({ title: "Product created", message: `${saved.name} saved successfully.` });
      reset();
      setModalOpen(false);
    } catch (err) {
      pushToast({ type: "error", title: "Product failed", message: err.message || "Failed to save product" });
    }
  };

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return products.filter((product) => {
      const match = [product.name, product.hsn].join(" ").toLowerCase().includes(query);
      if (!match) return false;
      if (filter === "hsn") return Boolean(product.hsn);
      if (filter === "nohsn") return !product.hsn;
      return true;
    });
  }, [products, search, filter]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Products</CardTitle>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Search and manage your product catalog.
            </p>
          </div>
          <Button type="button" onClick={() => setModalOpen(true)}>
            Add product
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Input
            placeholder="Search products"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="md:max-w-sm"
          />
          <Select value={filter} onChange={(event) => setFilter(event.target.value)} className="md:max-w-[200px]">
            <option value="all">All products</option>
            <option value="hsn">With HSN</option>
            <option value="nohsn">Without HSN</option>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Product catalog</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>Name</TH>
                <TH>HSN</TH>
                <TH className="text-right">Price</TH>
              </TRow>
            </THead>
            <tbody>
              {filtered.map((product) => (
                <TRow key={product._id || product.id}>
                  <TD>{product.name}</TD>
                  <TD>{product.hsn}</TD>
                  <TD className="text-right">{formatCurrency(product.price)}</TD>
                </TRow>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>

      <Modal open={modalOpen} title="Add product" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2 md:col-span-2">
            <Label>Product Name</Label>
            <Input {...register("name", { required: true })} />
          </div>
          <div className="space-y-2">
            <Label>HSN Code</Label>
            <Input {...register("hsn")} />
          </div>
          <div className="space-y-2">
            <Label>Price</Label>
            <Input type="number" min="0" {...register("price", { valueAsNumber: true })} />
          </div>
          <Button type="submit" className="md:col-span-3">Save product</Button>
        </form>
      </Modal>
    </div>
  );
}
