import React from "react";
import { useWatch } from "react-hook-form";
import { Table, THead, TRow, TH, TD } from "../components/ui/table.jsx";
import { Input } from "../components/ui/input.jsx";
import { Button } from "../components/ui/button.jsx";
import { formatCurrency } from "../utils/gst.js";

export default function ProductTable({ control, register, fields, remove }) {
  const items = useWatch({ control, name: "items" }) || [];

  return (
    <div className="overflow-x-auto">
      <Table>
        <THead>
          <TRow>
            <TH>Item Name</TH>
            <TH>HSN Code</TH>
            <TH>Qty</TH>
            <TH>Price</TH>
            <TH className="text-right">Total</TH>
            <TH />
          </TRow>
        </THead>
        <tbody>
          {fields.map((field, index) => {
            const qty = Number(items?.[index]?.qty || 0);
            const price = Number(items?.[index]?.price || 0);
            const total = qty * price;
            return (
              <TRow key={field.id}>
                <TD>
                  <Input {...register(`items.${index}.name`)} placeholder="Service name" />
                </TD>
                <TD>
                  <Input {...register(`items.${index}.hsn`)} placeholder="HSN" />
                </TD>
                <TD>
                  <Input type="number" min="1" {...register(`items.${index}.qty`, { valueAsNumber: true })} />
                </TD>
                <TD>
                  <Input type="number" min="0" {...register(`items.${index}.price`, { valueAsNumber: true })} />
                </TD>
                <TD className="text-right font-semibold">{formatCurrency(total)}</TD>
                <TD>
                  <Button
                    type="button"
                    variant="ghost"
                    className="text-xs"
                    onClick={() => remove(index)}
                  >
                    Remove
                  </Button>
                </TD>
              </TRow>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
}
