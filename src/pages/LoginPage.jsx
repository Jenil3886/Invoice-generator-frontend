import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../components/ui/button.jsx";
import { Input } from "../components/ui/input.jsx";
import { Label } from "../components/ui/label.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card.jsx";
import { useStore } from "../store/useStore.js";
import { authApi } from "../services/api.js";
import { useToast } from "../components/ui/toast.jsx";

export default function LoginPage() {
  const { register, handleSubmit } = useForm();
  const setAuth = useStore((state) => state.setAuth);
  const navigate = useNavigate();
  const { pushToast } = useToast();

  const onSubmit = async (data) => {
    try {
      const res = await authApi.login(data);
      setAuth({ token: res.token, user: res.user });
      pushToast({ title: "Logged in", message: "Welcome back." });
      navigate("/");
    } catch (err) {
      pushToast({ type: "error", title: "Login failed", message: err.message || "Login failed" });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Welcome back</CardTitle>
          <p className="text-sm text-slate-500">Login to manage your invoices.</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" placeholder="you@company.com" {...register("email", { required: true })} />
            </div>
            <div className="space-y-2">
              <Label>Password</Label>
              <Input type="password" placeholder="••••••••" {...register("password", { required: true })} />
            </div>
            <Button type="submit" className="w-full">Login</Button>
          </form>
          <p className="mt-4 text-center text-sm text-slate-500">
            New here? <Link className="font-semibold text-brand-600" to="/signup">Create an account</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
