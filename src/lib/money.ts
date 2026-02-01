export type Denomination = {
  value: number;
  type: "banknote" | "coin";
};

export const euroDenominations: Denomination[] = [
  { value: 500, type: "banknote" },
  { value: 200, type: "banknote" },
  { value: 100, type: "banknote" },
  { value: 50, type: "banknote" },
  { value: 20, type: "banknote" },
  { value: 10, type: "banknote" },
  { value: 5, type: "banknote" },
  { value: 2, type: "coin" },
  { value: 1, type: "coin" },
  { value: 0.5, type: "coin" },
  { value: 0.2, type: "coin" },
  { value: 0.1, type: "coin" },
  { value: 0.05, type: "coin" },
  { value: 0.02, type: "coin" },
  { value: 0.01, type: "coin" },
].sort((a, b) => b.value - a.value);

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(value);
};
