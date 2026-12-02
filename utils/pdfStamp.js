// utils/pdfStamp.js
// Marks a book PDF with the member's account ID before it's downloaded.
//   "watermark": a faint diagonal mark across every page, plus a footer line
//   "footer":    a footer line on every page only
// The ID is also written into the PDF's metadata.
import { readFile } from "node:fs/promises";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";

const GREY = rgb(0.42, 0.47, 0.55);

export async function stampedPdf(path, { memberId, style, title }) {
  const doc = await PDFDocument.load(await readFile(path));
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const footer = `Licensed to member ${memberId} - MetaTrader X Academy - for personal study only, not for sharing`;
  const mark = `Licensed to member ${memberId}`;
  const angle = 30;
  const rad = (angle * Math.PI) / 180;

  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();

    const footerSize = 7;
    const footerWidth = font.widthOfTextAtSize(footer, footerSize);
    page.drawText(footer, { x: (width - footerWidth) / 2, y: 12, size: footerSize, font, color: GREY });

    if (style === "watermark") {
      const size = 22;
      const w = font.widthOfTextAtSize(mark, size);
      for (const share of [0.3, 0.7]) {
        // Centre the rotated text on a point down the middle of the page.
        const cx = width / 2;
        const cy = height * share;
        page.drawText(mark, {
          x: cx - (w / 2) * Math.cos(rad),
          y: cy - (w / 2) * Math.sin(rad),
          size,
          font,
          color: GREY,
          opacity: 0.12,
          rotate: degrees(angle),
        });
      }
    }
  }

  if (title) doc.setTitle(title);
  doc.setSubject(mark);
  doc.setKeywords([`member:${memberId}`]);
  doc.setProducer("MetaTrader X Academy");
  return doc.save();
}
