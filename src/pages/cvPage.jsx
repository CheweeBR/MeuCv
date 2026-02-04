import { minimalista } from "../templates/minimalista"
import { moderno } from "../templates/moderno"
import { executivo } from "../templates/executivo"
import { cvLabels } from "../constants/cvLabels"

export default function CvPage({ data, template = "minimalista", lang = "pt" }) {
  const labels = cvLabels[lang] ?? cvLabels.pt

  return (
    <div className="print-area cv-print bg-white text-slate-900 w-[210mm] h-[297mm] box-border overflow-hidden">
      {template === "minimalista" && minimalista({ data, labels })}
      {template === "moderno" && moderno({ data, labels })}
      {template === "executivo" && executivo({ data, labels })}
    </div>
  )
}