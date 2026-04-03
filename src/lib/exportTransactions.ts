import type { Transaction } from "@/types/finance";

export function transactionsToCsv(rows: Transaction[]): string {
  const headers = ["date", "amount", "category", "type", "description"];
  const lines = [
    headers.join(","),
    ...rows.map((t) =>
      [
        t.date,
        t.amount,
        escapeCsv(t.category),
        t.type,
        escapeCsv(t.description),
      ].join(",")
    ),
  ];
  return lines.join("\r\n");
}

function escapeCsv(s: string): string {
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function downloadTextFile(
  filename: string,
  content: string,
  mime = "text/csv;charset=utf-8"
): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function transactionsToJson(rows: Transaction[]): string {
  return JSON.stringify(rows, null, 2);
}
