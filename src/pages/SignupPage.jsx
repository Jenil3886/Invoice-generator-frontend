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

export default function SignupPage() {
  const { register, handleSubmit } = useForm();
  const setAuth = useStore((state) => state.setAuth);
  const navigate = useNavigate();
  const { pushToast } = useToast();

  const onSubmit = async (data) => {
    try {
      const res = await authApi.signup(data);
      setAuth({ token: res.token, user: res.user });
      pushToast({ title: "Account created", message: "Welcome to Vyaprix." });
      navigate("/");
    } catch (err) {
      pushToast({ type: "error", title: "Signup failed", message: err.message || "Signup failed" });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <p className="text-sm text-slate-500">Start issuing GST invoices in minutes.</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input placeholder="Priya Kapoor" {...register("name", { required: true })} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" placeholder="you@company.com" {...register("email", { required: true })} />
            </div>
            <div className="space-y-2">
              <Label>Password</Label>
              <Input type="password" placeholder="Create a password" {...register("password", { required: true })} />
            </div>
            <Button type="submit" className="w-full">Get started</Button>
          </form>
          <p className="mt-4 text-center text-sm text-slate-500">
            Already have an account? <Link className="font-semibold text-brand-600" to="/login">Login</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
