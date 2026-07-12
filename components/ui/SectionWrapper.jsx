export default function SectionWrapper({ children, className = "", id }) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <div className="container-custom">{children}</div>
    </section>
  );
}
