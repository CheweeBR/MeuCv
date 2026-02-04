export function executivo({ data, labels }) {
  const {
    nome,
    profissao,
    fotoUrl,
    contato,
    sobreMim,
    experiencias = [],
    formacao = [],
    expertise = [],
    idiomas = [],
    redes = [],
  } = data

  return (
    <div className="bg-white text-slate-900 w-[210mm] min-h-[297mm] p-10 shadow-xl">
      {/* Header */}
      <header className="flex items-start gap-6 border-b border-slate-200 pb-6">
        {/* FOTO (condicional do jeito que você pediu) */}
        {fotoUrl && (
          <div className="w-28 h-28 rounded-full overflow-hidden bg-slate-200 border border-slate-300">
            {fotoUrl ? (
              <img
                src={fotoUrl}
                alt={nome}
                className="w-full h-full object-cover"
              />
            ) : null}
          </div>
        )}

        <div className="flex-1">
          <h1 className="text-4xl font-extrabold tracking-tight">{nome}</h1>
          <p className="text-slate-600 font-semibold text-lg">{profissao}</p>

          <div className="mt-3 text-sm text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
            {contato?.email && <span>{contato.email}</span>}
            {contato?.telefone && <span>{contato.telefone}</span>}
            {contato?.endereco && <span>{contato.endereco}</span>}
          </div>

          {!!redes.length && (
            <div className="mt-2 text-sm flex flex-wrap gap-x-4 gap-y-1">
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
        </div>
      </header>

      {/* Conteúdo */}
      <div className="mt-6 grid grid-cols-1 gap-6">
        {/* SOBRE MIM */}
        <section className="rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-bold tracking-widest text-slate-700">
            {labels.sobreMim}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">{sobreMim}</p>
        </section>

        {/* EXPERTISE + IDIOMAS */}
        <div className="grid grid-cols-2 gap-6">
          <section className="rounded-xl border border-slate-200 p-5">
            <h2 className="text-sm font-bold tracking-widest text-slate-700">
              {labels.expertise}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {expertise.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 text-sm rounded-full bg-slate-100 border border-slate-200"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 p-5">
            <h2 className="text-sm font-bold tracking-widest text-slate-700">
              {labels.idiomas}
            </h2>
            <div className="mt-3 text-sm text-slate-700 space-y-1">
              {idiomas.map((l) => (
                <div key={`${l.idioma}-${l.nivel}`}>
                  <span className="font-semibold">{l.idioma}</span> — {l.nivel}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* EXPERIÊNCIA */}
        {!!experiencias.length && (
          <section className="rounded-xl border border-slate-200 p-5">
            <h2 className="text-sm font-bold tracking-widest text-slate-700">
              {labels.experiencia}
            </h2>

            <div className="mt-4 space-y-5">
              {experiencias.map((exp) => (
                <div key={`${exp.empresa}-${exp.inicio}-${exp.cargo}`}>
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="font-bold">
                      {exp.cargo} · {exp.empresa}
                      {exp.local ? (
                        <span className="text-slate-500 font-semibold"> ({exp.local})</span>
                      ) : null}
                    </div>
                    <div className="text-xs text-slate-500 font-semibold whitespace-nowrap">
                      {exp.inicio} — {exp.fim}
                    </div>
                  </div>

                  {!!exp.atividades?.length && (
                    <ul className="mt-2 list-disc list-inside text-sm text-slate-700 space-y-1">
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

        {/* FORMAÇÃO */}
        {!!formacao.length && (
          <section className="rounded-xl border border-slate-200 p-5">
            <h2 className="text-sm font-bold tracking-widest text-slate-700">
              {labels.formacao}
            </h2>

            <div className="mt-4 space-y-3">
              {formacao.map((f) => (
                <div key={`${f.instituicao}-${f.periodo}`}>
                  <div className="font-bold">
                    {f.instituicao}{' '}
                    <span className="text-slate-500 font-semibold">({f.periodo})</span>
                  </div>
                  <div className="text-sm text-slate-700">• {f.curso}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}