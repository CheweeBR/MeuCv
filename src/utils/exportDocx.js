import { Document, Packer, Paragraph, TextRun } from "docx"
import { saveAs } from "file-saver"

export async function exportDocx({ data, labels, filename = "curriculo.docx" }) {
  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            children: [new TextRun({ text: data.nome, bold: true, size: 40 })],
          }),
          new Paragraph({
            children: [new TextRun({ text: data.profissao, size: 26 })],
          }),
          new Paragraph(""),

          new Paragraph({ children: [new TextRun({ text: labels.contato, bold: true })] }),
          ...(data.contato?.telefone ? [new Paragraph(`${labels.telefone}: ${data.contato.telefone}`)] : []),
          ...(data.contato?.email ? [new Paragraph(`${labels.email}: ${data.contato.email}`)] : []),
          ...(data.contato?.endereco ? [new Paragraph(`${labels.endereco}: ${data.contato.endereco}`)] : []),
          new Paragraph(""),

          new Paragraph({ children: [new TextRun({ text: labels.sobreMim, bold: true })] }),
          new Paragraph(data.sobreMim || ""),
          new Paragraph(""),

          new Paragraph({ children: [new TextRun({ text: labels.experiencia, bold: true })] }),
          ...(data.experiencias || []).flatMap((exp) => [
            new Paragraph({ children: [new TextRun({ text: `${exp.cargo} · ${exp.empresa}`, bold: true })] }),
            new Paragraph(`${exp.local || ""} (${exp.inicio} - ${exp.fim})`.trim()),
            ...(exp.atividades || []).map((a) => new Paragraph(`• ${a}`)),
            new Paragraph(""),
          ]),

          new Paragraph({ children: [new TextRun({ text: labels.formacao, bold: true })] }),
          ...(data.formacao || []).flatMap((f) => [
            new Paragraph({ children: [new TextRun({ text: f.instituicao, bold: true })] }),
            new Paragraph(`${f.curso} (${f.periodo})`),
            new Paragraph(""),
          ]),
        ],
      },
    ],
  })

  const blob = await Packer.toBlob(doc)
  saveAs(blob, filename)
}