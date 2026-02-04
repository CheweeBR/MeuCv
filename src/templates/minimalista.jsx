export function minimalista({ data, labels }) {
  const {
    nome,
    profissao,
    contato,
    sobreMim,
    experiencias = [],
    formacao = [],
    expertise = [],
    idiomas = [],
    redes = [],
  } = data

  return (
    <div className="bg-white text-slate-900 h-full box-border p-10 text-sm">
      {/* Header */}
      <header className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-extrabold tracking-tight">{nome}</h1>
        <p className="text-sm text-slate-600 font-semibold">{profissao}</p>

        <div className="mt-2 text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
          {contato?.email && <span>{contato.email}</span>}
          {contato?.telefone && <span>{contato.telefone}</span>}
          {contato?.endereco && <span>{contato.endereco}</span>}
        </div>

        {!!redes?.length && (
          <div className="mt-2 text-xs flex flex-wrap gap-x-3 gap-y-1">
            {redes.map((r) => (
              <a
                key={r.url}
                className="text-green-700 hover:underline break-words"
                href={r.url}
                target="_blank"
                rel="noreferrer"
              >
                {r.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* About */}
      <section className="mt-6">
        <h2 className="text-base font-extrabold tracking-wide">{labels.sobreMim}</h2>
        <p className="mt-2 text-sm leading-snug text-slate-700">{sobreMim}</p>
      </section>

      {/* Expertise */}
      {!!expertise.length && (
        <section className="mt-6">
          <h2 className="text-base font-extrabold tracking-wide">{labels.expertise}</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {expertise.map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 text-xs rounded-full bg-slate-100 border border-slate-200"
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {!!experiencias.length && (
        <section className="mt-6">
          <h2 className="text-base font-extrabold tracking-wide">{labels.experiencia}</h2>

          <div className="mt-3 space-y-4">
            {experiencias.map((exp) => (
              <div key={`${exp.empresa}-${exp.inicio}-${exp.cargo}`} className="break-inside-avoid">
                <div className="text-base font-bold">
                  {exp.cargo} · {exp.empresa}
                  {exp.local ? <span className="text-slate-500"> ({exp.local})</span> : null}
                </div>

                <div className="text-xs text-slate-600">
                  {exp.inicio} — {exp.fim}
                </div>

                {!!exp.atividades?.length && (
                  <ul className="mt-2 list-disc list-inside text-xs text-slate-700 space-y-1">
                    {exp.atividades.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {!!formacao.length && (
        <section className="mt-6">
          <h2 className="text-base font-extrabold tracking-wide">{labels.formacao}</h2>
          <div className="mt-3 space-y-3">
            {formacao.map((f) => (
              <div key={`${f.instituicao}-${f.periodo}`}>
                <div className="text-sm font-bold">{f.instituicao}</div>
                <div className="text-xs text-slate-700">{f.curso}</div>
                <div className="text-xs text-slate-500">{f.periodo}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {!!idiomas.length && (
        <section className="mt-6">
          <h2 className="text-base font-extrabold tracking-wide">{labels.idiomas}</h2>
          <div className="mt-2 text-xs text-slate-700 space-y-1">
            {idiomas.map((l) => (
              <div key={`${l.idioma}-${l.nivel}`}>
                {l.idioma} — {l.nivel}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}