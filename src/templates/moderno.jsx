export function moderno({ data, labels }) {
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
    <div className="bg-white text-slate-900 w-[210mm] min-h-[297mm] shadow-xl overflow-hidden">
      <div className="grid grid-cols-[78mm_1fr] min-h-[297mm]">
        <aside className="bg-slate-100 p-8 border-r border-slate-200">
          <div className="flex justify-center">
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

          </div>

          <div className="mt-6 text-center">
            <h1 className="text-xl font-extrabold leading-tight">{nome}</h1>
            <p className="text-slate-600 font-semibold mt-1">{profissao}</p>
          </div>

          {/* CONTATO */}
          <section className="mt-8">
            <h2 className="text-sm font-bold tracking-widest text-slate-700">
              {labels.contato}
            </h2>

            <div className="mt-3 text-sm space-y-3">
              {contato?.telefone && (
                <div>
                  <div className="text-xs text-slate-500 font-semibold">
                    {labels.telefone}
                  </div>
                  <div>{contato.telefone}</div>
                </div>
              )}

              {contato?.email && (
                <div>
                  <div className="text-xs text-slate-500 font-semibold">
                    {labels.email}
                  </div>
                  <div className="break-words">{contato.email}</div>
                </div>
              )}

              {contato?.endereco && (
                <div>
                  <div className="text-xs text-slate-500 font-semibold">
                    {labels.endereco}
                  </div>
                  <div>{contato.endereco}</div>
                </div>
              )}
            </div>
          </section>

          {/* EXPERTISE */}
          {!!expertise.length && (
            <section className="mt-8">
              <h2 className="text-sm font-bold tracking-widest text-slate-700">
                {labels.expertise}
              </h2>
              <ul className="mt-3 text-sm list-disc list-inside space-y-1">
                {expertise.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {/* IDIOMAS */}
          {!!idiomas.length && (
            <section className="mt-8">
              <h2 className="text-sm font-bold tracking-widest text-slate-700">
                {labels.idiomas}
              </h2>
              <div className="mt-3 text-sm space-y-1">
                {idiomas.map((l) => (
                  <div key={`${l.idioma}-${l.nivel}`}>
                    {l.idioma} - {l.nivel}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* REDES */}
          {!!redes.length && (
            <section className="mt-8">
              <h2 className="text-sm font-bold tracking-widest text-slate-700">
                {labels.redes}
              </h2>
              <div className="mt-3 text-sm space-y-2">
                {redes.map((r) => (
                  <a
                    key={r.url}
                    className="block text-green-700 hover:underline break-words"
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {r.label}
                  </a>
                ))}
              </div>
            </section>
          )}
        </aside>

        {/* CONTEÚDO PRINCIPAL */}
       <main className="p-10">

          {/* SOBRE MIM */}
          <section>
            <h2 className="text-lg font-extrabold tracking-wide">{labels.sobreMim}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">{sobreMim}</p>
          </section>

          {/* EXPERIÊNCIA */}
          {!!experiencias.length && (
            <section className="mt-8">
              <h2 className="text-lg font-extrabold tracking-wide">
                {labels.experiencia}
              </h2>

              <div className="mt-4 space-y-5">
                {experiencias.map((exp) => (
                  <div key={`${exp.empresa}-${exp.inicio}-${exp.cargo}`} className="break-inside-avoid">
                    <div className="font-bold">
                      {exp.empresa}
                      {exp.local ? (
                        <span className="font-semibold"> - {exp.local}</span>
                      ) : null}
                    </div>

                    <div className="text-sm text-slate-600">
                      {exp.cargo} ({exp.inicio} - {exp.fim})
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
            <section className="mt-8">
              <h2 className="text-lg font-extrabold tracking-wide">{labels.formacao}</h2>
              <div className="mt-4 space-y-3">
                {formacao.map((f) => (
                  <div key={`${f.instituicao}-${f.periodo}`}>
                    <div className="font-bold">
                      {f.instituicao}{" "}
                      <span className="text-slate-600 font-semibold">
                        ({f.periodo})
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-sm text-slate-700 mt-1">
                      <li>{f.curso}</li>
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}