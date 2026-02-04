import ToolbarIdiomas from "./toolbarIdiomas"
import ToolbarTemplates from "./toolbarTemplates"
import ToolbarExport from "./toolbarExport"

export default function Toolbar( { lang, setLang, template, setTemplate, data} ) {
    return (
        <nav className="no-print flex gap-3 px-6 py-4 border-b border-slate-700">
            <ToolbarIdiomas setLang={setLang} lang={lang} />

            <div className="flex-1" />
            <ToolbarTemplates template={template} setTemplate={setTemplate} />

            <div className="flex-1" />
            <ToolbarExport data={{ lang } } />

        </nav>

    )
}