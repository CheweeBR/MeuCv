import { exportTxt } from "../../utils/exportTXT"
import { exportDocx } from "../../utils/exportDocx"
import { cvLabels } from "../../constants/cvLabels"

export default function ToolbarExport({ data }) {
  const lang = data?.lang ?? "pt"
  const labels = cvLabels[lang] ?? cvLabels.pt

  const onPdf = () => window.print()

  const onTxt = () =>
    exportTxt({
      data,
      labels,
      filename: `cv-${lang}.txt`,
    })

  const onDocx = async () =>
    exportDocx({
      data,
      labels,
      filename: `cv-${lang}.docx`,
    })

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onPdf}
        className="px-4 py-2 rounded-md bg-slate-800 hover:bg-slate-700 transition"
      >
        PDF
      </button>

      <button
        onClick={onDocx}
        className="px-4 py-2 rounded-md bg-slate-800 hover:bg-slate-700 transition"
      >
        DOCX
      </button>

      <button
        onClick={onTxt}
        className="px-4 py-2 rounded-md bg-slate-800 hover:bg-slate-700 transition"
      >
        TXT
      </button>
    </div>
  )
}