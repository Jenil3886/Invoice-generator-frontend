import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useStore } from "../store/useStore.js";
import { customerApi } from "../services/api.js";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card.jsx";
import { Input } from "../components/ui/input.jsx";
import { Label } from "../components/ui/label.jsx";
import { Button } from "../components/ui/button.jsx";
import { Table, THead, TRow, TH, TD } from "../components/ui/table.jsx";
import { useToast } from "../components/ui/toast.jsx";
import { Select } from "../components/ui/select.jsx";
import { Modal } from "../components/ui/modal.jsx";

export default function CustomersPage() {
  const customers = useStore((state) => state.customers);
  const addCustomer = useStore((state) => state.addCustomer);
  const { register, handleSubmit, reset } = useForm();
  const { pushToast } = useToast();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);

  const onSubmit = async (data) => {
    try {
      const saved = await customerApi.create(data);
      addCustomer(saved);
      pushToast({ title: "Customer created", message: `${saved.name} added successfully.` });
      reset();
      setModalOpen(false);
    } catch (err) {
      pushToast({ type: "error", title: "Customer failed", message: err.message || "Failed to save customer" });
    }
  };

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return customers.filter((customer) => {
      const match = [customer.name, customer.businessName, customer.gstin, customer.phone]
        .join(" ")
        .toLowerCase()
        .includes(query);
      if (!match) return false;
      if (filter === "gstin") return Boolean(customer.gstin);
      if (filter === "nogstin") return !customer.gstin;
      return true;
    });
  }, [customers, search, filter]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Customers</CardTitle>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Search and manage your customer list.
            </p>
          </div>
          <Button type="button" onClick={() => setModalOpen(true)}>
            Add customer
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Input
            placeholder="Search customers"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="md:max-w-sm"
          />
          <Select value={filter} onChange={(event) => setFilter(event.target.value)} className="md:max-w-[200px]">
            <option value="all">All customers</option>
            <option value="gstin">With GSTIN</option>
            <option value="nogstin">Without GSTIN</option>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Customer list</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>Name</TH>
                <TH>Business</TH>
                <TH>GSTIN</TH>
                <TH>Phone</TH>
              </TRow>
            </THead>
            <tbody>
              {filtered.map((customer) => (
                <TRow key={customer._id || customer.id}>
                  <TD>{customer.name}</TD>
                  <TD>{customer.businessName}</TD>
                  <TD>{customer.gstin}</TD>
                  <TD>{customer.phone}</TD>
                </TRow>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>

      <Modal open={modalOpen} title="Add customer" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input {...register("name", { required: true })} />
          </div>
          <div className="space-y-2">
            <Label>Business Name</Label>
            <Input {...register("businessName")} />
          </div>
          <div className="space-y-2">
            <Label>GSTIN</Label>
            <Input {...register("gstin")} />
          </div>
          <div className="space-y-2">
            <Label>Phone</Label>
            <Input {...register("phone")} />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Address</Label>
            <Input {...register("address")} />
          </div>
          <Button type="submit" className="md:col-span-2">Save customer</Button>
        </form>
      </Modal>
    </div>
  );
}
