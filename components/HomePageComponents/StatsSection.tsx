// app/components/homepage/StatsSection.tsx
const stats = [
  { value: '$50K', label: 'Revenue Generated', emoji: '💰' },
  { value: '1M', label: 'Clicks Processed', emoji: '🔗' },
  { value: '2M', label: 'Users Empowered', emoji: '👥' },
];

export default function StatsSection() {
  return (
    <section className="mb-20 mx-[5px]">
            <div className="phantom-card glass-card p-6">
              <div className="flex flex-wrap justify-around gap-8">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl mb-2">{stat.emoji}</div>
                    <div className="phantom-text-primary text-2xl font-bold">{stat.value}</div>
                    <div className="phantom-text-secondary">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
  );
}