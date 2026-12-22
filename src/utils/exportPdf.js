import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
// Capture the selected template at double resolution and paginate onto A4 sheets.
export async function exportPdf(name) {
  await document.fonts.ready;
  const node = document.querySelector(".preview .resume");
  await Promise.all(Array.from(node.querySelectorAll("img")).map(img=>img.decode()));
  const canvas = await html2canvas(node, {
    scale: 2,
    backgroundColor: "#ffffff",
    useCORS: true,
  });
  const pdf = new jsPDF("p", "mm", "a4");
  const width = 210,
    height = (canvas.height * width) / canvas.width;
  let remaining = height,
    y = 0;
  pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, y, width, height);
  remaining -= 297;
  while (remaining > 0) {
    y -= 297;
    pdf.addPage();
    pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, y, width, height);
    remaining -= 297;
  }
  pdf.save((name.trim().replace(/[^a-zA-Z0-9 _-]/g, "") || "Resume") + ".pdf");
}
