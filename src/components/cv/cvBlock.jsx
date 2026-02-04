export default function CvBlock({ id, title, children, className = "" }) {
  return (
    <section
      data-cv-block
      data-block-id={id}
      data-block-title={title ?? id}
      className={className}
    >
      {children}
    </section>
  )
}