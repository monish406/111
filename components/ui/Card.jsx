export default function Card({ icon: Icon, title, description, children }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-lg hover:-translate-y-1">
      {Icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <Icon className="text-primary" size={24} />
        </div>
      )}
      {title && <h3 className="text-xl font-semibold text-dark mb-2">{title}</h3>}
      {description && <p className="text-gray-600">{description}</p>}
      {children}
    </div>
  );
}
