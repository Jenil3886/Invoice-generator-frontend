import React from "react";
import { Card, CardContent } from "./ui/card.jsx";

export default function AnalyticsCard({ label, value, helper }) {
  return (
    <Card>
      <CardContent>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
        <h3 className="mt-2 text-2xl font-bold text-slate-900">{value}</h3>
        <p className="mt-2 text-xs text-slate-400">{helper}</p>
      </CardContent>
    </Card>
  );
}
