const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatBRL(amountCents: number): string {
  return brl.format(amountCents / 100);
}
