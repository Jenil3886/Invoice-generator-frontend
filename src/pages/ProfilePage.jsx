import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useStore } from "../store/useStore.js";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card.jsx";
import { Button } from "../components/ui/button.jsx";
import { Input } from "../components/ui/input.jsx";
import { Label } from "../components/ui/label.jsx";
import { Select } from "../components/ui/select.jsx";
import { INDIA_STATES } from "../utils/states.js";
import { settingsApi } from "../services/api.js";
import { useToast } from "../components/ui/toast.jsx";

export default function ProfilePage() {
  const user = useStore((state) => state.auth.user);
  const logout = useStore((state) => state.logout);
  const settings = useStore((state) => state.settings);
  const updateSettings = useStore((state) => state.updateSettings);
  const { pushToast } = useToast();
  const [editMode, setEditMode] = useState(false);

  const { register, handleSubmit, reset, setValue, watch } = useForm({
    defaultValues: settings
  });

  useEffect(() => {
    reset(settings);
  }, [settings, reset]);

  const logo = watch("logo");

  const handleLogoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setValue("logo", reader.result);
    reader.readAsDataURL(file);
  };

  const onSubmit = async (data) => {
    try {
      const saved = await settingsApi.update(data);
      updateSettings(saved);
      pushToast({ title: "Profile updated", message: "Company details saved." });
      setEditMode(false);
    } catch (err) {
      pushToast({ type: "error", title: "Save failed", message: err.message || "Failed to save details" });
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Profile</CardTitle>
            <p className="text-sm text-slate-500 dark:text-slate-400">Manage your account details.</p>
          </div>
          <Button variant="outline" onClick={logout}>
            Logout
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Name</p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">{user?.name || "-"}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">{user?.email || "-"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Company details</CardTitle>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Seller information used on invoices.
            </p>
          </div>
          <div className="flex gap-2">
            {!editMode ? (
              <Button variant="outline" onClick={() => setEditMode(true)}>
                Edit
              </Button>
            ) : (
              <Button variant="ghost" onClick={() => { reset(settings); setEditMode(false); }}>
                Cancel
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {!editMode ? (
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Business Name</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">{settings.businessName || "-"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">GSTIN</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">{settings.gstin || "-"}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Address</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">{settings.address || "-"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Phone</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">{settings.phone || "-"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">{settings.email || "-"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">State</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">{settings.state || "-"}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Logo</p>
                {settings.logo ? (
                  <img src={settings.logo} alt="logo" className="mt-2 h-12 w-12 rounded-lg object-cover" />
                ) : (
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">No logo uploaded</p>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Business Name</Label>
                <Input {...register("businessName")} />
              </div>
              <div className="space-y-2">
                <Label>GSTIN</Label>
                <Input {...register("gstin")} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Address</Label>
                <Input {...register("address")} />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input {...register("phone")} />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input {...register("email")} />
              </div>
              <div className="space-y-2">
                <Label>State</Label>
                <Select {...register("state")}>
                  {INDIA_STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Company Logo</Label>
                <Input type="file" accept="image/*" onChange={handleLogoUpload} />
                {logo && (
                  <img src={logo} alt="logo preview" className="mt-2 h-12 w-12 rounded-lg object-cover" />
                )}
              </div>
              <Button type="submit" className="md:col-span-2">
                Save changes
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
