import React from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Button } from "../components/ui/button.jsx";

export default function DownloadPdfButton({ invoiceNumber, targetId }) {
  const handleDownload = async () => {
    const element = document.getElementById(targetId);
    if (!element) return;

    const canvas = await html2canvas(element, { scale: 2, useCORS: true });
    const imageData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 20;
    const availableWidth = pageWidth - margin * 2;
    const availableHeight = pageHeight - margin * 2;

    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(availableWidth / imgWidth, availableHeight / imgHeight);
    const renderWidth = imgWidth * ratio;
    const renderHeight = imgHeight * ratio;

    pdf.addImage(
      imageData,
      "PNG",
      margin,
      margin,
      renderWidth,
      renderHeight
    );

    const fileName = `invoice-${invoiceNumber || "draft"}.pdf`;
    pdf.save(fileName);
  };

  return (
    <Button type="button" variant="outline" className="no-print" onClick={handleDownload}>
      Download PDF
    </Button>
  );
}
