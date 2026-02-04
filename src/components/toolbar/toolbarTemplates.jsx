import {templateList} from "../../constants/templateList";


export default function ToolbarTemplates({ template, setTemplate }) {
    return (
        <div className="flex items-center gap-2 font-bold text-lg">
            
            {templateList.map((item) => (
                <button
                    key={item.id}
                    onClick={() => setTemplate(item.id)}
                    className={`px-4 py-2 rounded-md transition ${

                        template === item.id 
                            ? 'bg-slate-100 text-black font-semibold'
                            : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                >
                    {item.name}
                </button>
            ))}

        </div>
    )
}