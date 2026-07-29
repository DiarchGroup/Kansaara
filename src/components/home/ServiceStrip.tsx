const items = [
  {
    label: 'Complimentary shipping on qualifying orders',
    icon: (
      <path d="M1 3h13v10H1zM14 6h4l3 3v4h-7M5.5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17.5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4" />
    ),
  },
  {
    label: 'Food-grade purity assured',
    icon: <path d="M12 2l8 4v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6zM9 12l2 2 4-4" />,
  },
  {
    label: 'Return within 14 days',
    icon: <path d="M21 2v6h-6M21 8A9 9 0 1 0 12 21a9 9 0 0 0 8.5-6" />,
  },
  {
    label: 'Kalai care support',
    icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM9 9h6M9 13h4" />,
  },
] as const;

export default function ServiceStrip() {
  return (
    <section className="service-strip">
      <div className="container">
        <div className="service-strip-grid">
          {items.map((item) => (
            <div key={item.label} className="service-item">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {item.icon}
              </svg>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
