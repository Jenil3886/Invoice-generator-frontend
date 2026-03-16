import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useStore } from "../store/useStore.js";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card.jsx";
import { Input } from "../components/ui/input.jsx";
import { Label } from "../components/ui/label.jsx";
import { Button } from "../components/ui/button.jsx";
import { Select } from "../components/ui/select.jsx";
import { INDIA_STATES } from "../utils/states.js";
import { settingsApi } from "../services/api.js";
import { useToast } from "../components/ui/toast.jsx";

export default function SettingsPage() {
  const settings = useStore((state) => state.settings);
  const updateSettings = useStore((state) => state.updateSettings);
  const { register, handleSubmit, setValue, watch, reset } = useForm({
    defaultValues: settings
  });
  const { pushToast } = useToast();

  useEffect(() => {
    reset(settings);
  }, [settings, reset]);

  const logo = watch("logo");

  const onSubmit = async (data) => {
    try {
      const saved = await settingsApi.update(data);
      updateSettings(saved);
      pushToast({ title: "Settings saved", message: "Seller details updated." });
    } catch (err) {
      pushToast({ type: "error", title: "Settings failed", message: err.message || "Failed to save settings" });
    }
  };

  const handleLogoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setValue("logo", reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Company settings</CardTitle>
        </CardHeader>
        <CardContent>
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
                <img src={logo} alt="logo preview" className="mt-2 h-16 w-16 rounded-lg object-cover" />
              )}
            </div>
            <Button type="submit" className="md:col-span-2">Save settings</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
