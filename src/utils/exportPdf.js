// src/utils/exportPdf.js
import html2pdf from 'html2pdf.js'

export function exportPdf({
  element,
  filename = 'cv.pdf',
}) {
  if (!element) {
    console.warn('exportPdf: elemento não encontrado')
    return
  }

  const options = {
    margin: 0,
    filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    },
    pagebreak: {
      mode: ['css', 'legacy'],
    },
  }

  html2pdf()
    .set(options)
    .from(element)
    .save()
}