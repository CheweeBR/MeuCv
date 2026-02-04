
export default function ToolbarIdiomas({ setLang, lang }) {
    
    return (
        <div className="flex items-center gap-2 font-bold text-lg">
            <button
                onClick={() => setLang('pt')}
                className={`px-4 py-2 rounded-md transition ${
                    lang === 'pt'
                        ? 'bg-green-500 text-black font-semibold'
                        : 'bg-slate-800 hover:bg-slate-700'
                }`}
            >
                PT
            </button>
            <button
                onClick={() => setLang('en')}
                className={`px-4 py-2 rounded-md transition ${
                    lang === 'en'
                        ? 'bg-green-500 text-black font-semibold'
                        : 'bg-slate-800 hover:bg-slate-700'
                }`}
            >
                EN
            </button>
        </div>
    )
}
