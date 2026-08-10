export default function SectionContainer({ id, className = "", children }) {
  return (
    <section id={id} className={`px-6 py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}
