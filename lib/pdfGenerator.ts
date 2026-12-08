import type { DailySalesRecord } from "@/types/kitchen";

/**
 * Escapes characters for PDF literal text strings in WinAnsi encoding.
 */
function escapePdfText(input: string): string {
  return input
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x20-\x7E]/g, " ");
}

function formatInrAscii(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-IN")}`;
}

/**
 * Generates a valid, self-contained A4 PDF binary for the selected DailySalesRecord
 * entirely on the client with zero external dependencies.
 */
export function buildSalesReportPdfBlob(record: DailySalesRecord): Blob {
  const lines: string[] = [];

  // Header Banner Background (Deep Black #090909)
  lines.push("0.035 0.035 0.035 rg");
  lines.push("36 720 523 86 re f");

  // Neon Orange accent bar (#FF5A1F)
  lines.push("1 0.353 0.122 rg");
  lines.push("36 720 523 4 re f");

  // Brand Title in Header
  lines.push("BT");
  lines.push("/F2 22 Tf");
  lines.push("1 1 1 rg");
  lines.push("52 768 Td");
  lines.push(`(${escapePdfText("BRO'S KITCHEN")}) Tj`);
  lines.push("ET");

  // Subtitle in Header
  lines.push("BT");
  lines.push("/F1 10 Tf");
  lines.push("0.78 1 0.239 rg"); // Electric Lime #C7FF3D
  lines.push("52 746 Td");
  lines.push(`(${escapePdfText("DAILY SALES REPORT (FRONTEND DEMONSTRATION)")}) Tj`);
  lines.push("ET");

  // Report Date Right-aligned area in Header
  lines.push("BT");
  lines.push("/F1 10 Tf");
  lines.push("0.85 0.85 0.85 rg");
  lines.push("385 768 Td");
  lines.push(`(${escapePdfText(`Report Date: ${record.date}`)}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F1 9 Tf");
  lines.push("0.7 0.7 0.7 rg");
  lines.push("385 748 Td");
  lines.push(`(${escapePdfText("Bold Taste. Bold Experience.")}) Tj`);
  lines.push("ET");

  // Summary Strip
  lines.push("0.96 0.96 0.96 rg");
  lines.push("36 655 523 48 re f");
  lines.push("0.85 0.85 0.85 RG");
  lines.push("0.8 w");
  lines.push("36 655 523 48 re S");

  lines.push("BT");
  lines.push("/F1 9 Tf");
  lines.push("0.35 0.35 0.35 rg");
  lines.push("52 684 Td");
  lines.push(`(${escapePdfText("GRAND QUANTITY")}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F2 16 Tf");
  lines.push("0.05 0.05 0.05 rg");
  lines.push("52 666 Td");
  lines.push(`(${escapePdfText(`${record.grandQuantity} items`)}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F1 9 Tf");
  lines.push("0.35 0.35 0.35 rg");
  lines.push("260 684 Td");
  lines.push(`(${escapePdfText("GRAND TOTAL")}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F2 16 Tf");
  lines.push("1 0.353 0.122 rg");
  lines.push("260 666 Td");
  lines.push(`(${escapePdfText(formatInrAscii(record.grandTotal))}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F1 9 Tf");
  lines.push("0.35 0.35 0.35 rg");
  lines.push("430 684 Td");
  lines.push(`(${escapePdfText("PRODUCTS TRACKED")}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F2 16 Tf");
  lines.push("0.05 0.05 0.05 rg");
  lines.push("430 666 Td");
  lines.push(`(${escapePdfText(`${record.items.length}`)}) Tj`);
  lines.push("ET");

  // Table Header
  let y = 616;
  lines.push("0.1 0.1 0.1 rg");
  lines.push(`36 ${y} 523 26 re f`);

  lines.push("BT");
  lines.push("/F2 10 Tf");
  lines.push("1 1 1 rg");
  lines.push(`52 ${y + 9} Td`);
  lines.push(`(${escapePdfText("PRODUCT NAME")}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F2 10 Tf");
  lines.push("1 1 1 rg");
  lines.push(`285 ${y + 9} Td`);
  lines.push(`(${escapePdfText("QTY")}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F2 10 Tf");
  lines.push("1 1 1 rg");
  lines.push(`365 ${y + 9} Td`);
  lines.push(`(${escapePdfText("RATE")}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F2 10 Tf");
  lines.push("1 1 1 rg");
  lines.push(`465 ${y + 9} Td`);
  lines.push(`(${escapePdfText("AMOUNT")}) Tj`);
  lines.push("ET");

  // Product Rows
  y -= 28;
  record.items.forEach((item, index) => {
    if (y < 110) return;

    if (index % 2 === 0) {
      lines.push("0.98 0.98 0.98 rg");
      lines.push(`36 ${y} 523 26 re f`);
    }

    lines.push("0.9 0.9 0.9 RG");
    lines.push("0.5 w");
    lines.push(`36 ${y} m 559 ${y} l S`);

    lines.push("BT");
    lines.push("/F1 10 Tf");
    lines.push("0.1 0.1 0.1 rg");
    lines.push(`52 ${y + 9} Td`);
    lines.push(`(${escapePdfText(item.productName)}) Tj`);
    lines.push("ET");

    lines.push("BT");
    lines.push("/F1 10 Tf");
    lines.push("0.1 0.1 0.1 rg");
    lines.push(`285 ${y + 9} Td`);
    lines.push(`(${escapePdfText(String(item.quantity))}) Tj`);
    lines.push("ET");

    lines.push("BT");
    lines.push("/F1 10 Tf");
    lines.push("0.3 0.3 0.3 rg");
    lines.push(`365 ${y + 9} Td`);
    lines.push(`(${escapePdfText(formatInrAscii(Math.round(item.unitPrice)))}) Tj`);
    lines.push("ET");

    lines.push("BT");
    lines.push("/F2 10 Tf");
    lines.push("0.05 0.05 0.05 rg");
    lines.push(`465 ${y + 9} Td`);
    lines.push(`(${escapePdfText(formatInrAscii(item.totalAmount))}) Tj`);
    lines.push("ET");

    y -= 26;
  });

  // Grand Total Row
  y -= 6;
  lines.push("0.035 0.035 0.035 rg");
  lines.push(`36 ${y} 523 30 re f`);

  lines.push("BT");
  lines.push("/F2 11 Tf");
  lines.push("1 1 1 rg");
  lines.push(`52 ${y + 10} Td`);
  lines.push(`(${escapePdfText("GRAND TOTAL")}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F2 11 Tf");
  lines.push("0.78 1 0.239 rg");
  lines.push(`285 ${y + 10} Td`);
  lines.push(`(${escapePdfText(`${record.grandQuantity} Qty`)}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F2 12 Tf");
  lines.push("1 0.353 0.122 rg");
  lines.push(`465 ${y + 10} Td`);
  lines.push(`(${escapePdfText(formatInrAscii(record.grandTotal))}) Tj`);
  lines.push("ET");

  // Footer note
  lines.push("BT");
  lines.push("/F1 8 Tf");
  lines.push("0.45 0.45 0.45 rg");
  lines.push("36 52 Td");
  lines.push(
    `(${escapePdfText(
      "Generated by Bro's Kitchen Frontend Demo Platform. Sample/demonstration figures only."
    )}) Tj`
  );
  lines.push("ET");

  const streamContent = lines.join("\n");

  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

export function downloadSalesReportPdf(record: DailySalesRecord): void {
  const blob = buildSalesReportPdfBlob(record);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Bros_Kitchen_Sales_Report_${record.date}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
