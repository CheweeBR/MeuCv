function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function cvToTxt(data, labels) {
  const lines = []

  lines.push(data.nome)
  lines.push(data.profissao)
  lines.push("")

  lines.push(labels.contato)
  if (data.contato?.telefone) lines.push(`${labels.telefone}: ${data.contato.telefone}`)
  if (data.contato?.email) lines.push(`${labels.email}: ${data.contato.email}`)
  if (data.contato?.endereco) lines.push(`${labels.endereco}: ${data.contato.endereco}`)
  lines.push("")

  lines.push(labels.sobreMim)
  lines.push(data.sobreMim || "")
  lines.push("")

  lines.push(labels.experiencia)
  ;(data.experiencias || []).forEach((exp) => {
    lines.push(`${exp.empresa} - ${exp.local || ""}`.trim())
    lines.push(`${exp.cargo} (${exp.inicio} - ${exp.fim})`)
    ;(exp.atividades || []).forEach((a) => lines.push(`- ${a}`))
    lines.push("")
  })

  lines.push(labels.formacao)
  ;(data.formacao || []).forEach((f) => {
    lines.push(`${f.instituicao} (${f.periodo})`)
    lines.push(`- ${f.curso}`)
    lines.push("")
  })

  if ((data.expertise || []).length) {
    lines.push(labels.expertise)
    lines.push((data.expertise || []).join(", "))
    lines.push("")
  }

  if ((data.idiomas || []).length) {
    lines.push(labels.idiomas)
    ;(data.idiomas || []).forEach((l) => lines.push(`- ${l.idioma}: ${l.nivel}`))
    lines.push("")
  }

  if ((data.redes || []).length) {
    lines.push(labels.redes)
    ;(data.redes || []).forEach((r) => lines.push(`- ${r.label}: ${r.url}`))
    lines.push("")
  }

  return lines.join("\n")
}

export function exportTxt({ data, labels, filename = "curriculo.txt" }) {
  const content = cvToTxt(data, labels)
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
  downloadBlob(filename, blob)
}