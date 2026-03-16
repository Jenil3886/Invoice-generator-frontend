export function calculateTotals(items, sellerState, buyerState) {
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.total || 0),
    0
  );
  const sameState = sellerState && buyerState && sellerState === buyerState;
  const cgst = sameState ? subtotal * 0.025 : 0;
  const sgst = sameState ? subtotal * 0.025 : 0;
  const igst = !sameState ? subtotal * 0.05 : 0;
  const grandTotal = subtotal + cgst + sgst + igst;

  return { subtotal, cgst, sgst, igst, grandTotal, sameState };
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(value || 0);
}
