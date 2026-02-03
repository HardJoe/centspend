export type Denomination = {
  value: number;
  type: "banknote" | "coin";
};

export type DenominationInventory = {
  denomination: Denomination;
  count: number;
  maxCount: number;
};

export const euroDenominations: Denomination[] = [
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
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "EUR",
  }).format(value);
};

// Maximum inventory for Smart Spender level
export const smartSpenderMaxInventory: Record<number, number> = {
  200: 2,    // €200 banknote: 1
  100: 1,    // €100 banknote: 1
  50: 1,     // €50 banknote: 2
  20: 2,     // €20 banknote: 2
  10: 1,     // €10 banknote: 1
  5: 1,      // €5 banknote: 1
  2: 2,      // €2 coin: 2
  1: 1,      // €1 coin: 2
  0.5: 1,    // 50 cent coin: 1
  0.2: 2,    // 20 cent coin: 2
  0.1: 1,    // 10 cent coin: 1
  0.05: 1,   // 5 cent coin: 1
  0.02: 2,   // 2 cent coin: 2
  0.01: 1,   // 1 cent coin: 1
};

export const createInventory = (): DenominationInventory[] => {
  return euroDenominations.map((denom) => ({
    denomination: denom,
    count: smartSpenderMaxInventory[denom.value],
    maxCount: smartSpenderMaxInventory[denom.value],
  }));
};
