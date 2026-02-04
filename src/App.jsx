import { useMemo, useState } from "react"
import CvPage from "./pages/cvPage"
import Toolbar from "./components/toolbar/toolbarStructure"
import { curriculoPt, curriculoEn } from "./data/curriculo"

function App() {
  const [lang, setLang] = useState("pt")
  const [template, setTemplate] = useState("minimalista")

  const data = useMemo(() => {
    return lang === "en" ? curriculoEn : curriculoPt
  }, [lang])

  // passa o idioma no data pro ToolbarExport (TXT/DOCX usam labels)
  const dataWithLang = useMemo(() => ({ ...data, lang }), [data, lang])

  return (
    <div className=" min-h-screen bg-slate-900 text-slate-100">
      <Toolbar
        lang={lang}
        setLang={setLang}
        template={template}
        setTemplate={setTemplate}
        data={dataWithLang}
      />

      <main className="p-6 flex justify-center print-root">
        <CvPage data={data} template={template} lang={lang} />
      </main>
    </div>
  )
}

export default App