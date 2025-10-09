const stats = [
  { number: "10K+", label: "Links Created" },
  { number: "50K+", label: "Transactions Executed" },
  { number: "99.9%", label: "Success Rate" },
  { number: "24/7", label: "Uptime" }
];

export default function StatsSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="phantom-text-accent text-3xl font-bold mb-2">
                {stat.number}
              </div>
              <div className="phantom-text-secondary text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}