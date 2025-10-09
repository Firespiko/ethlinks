import Card from "./Card";

const testimonials = [
  {
    name: "Alex C.",
    role: "DeFi Developer",
    content: "EthLinks revolutionized how we onboard users to our dApp. No more confusing transaction setups!",
    avatar: "👨‍💻"
  },
  {
    name: "Sarah M.",
    role: "DAO Contributor",
    content: "Finally, a way to share complex contract interactions that anyone can understand and execute.",
    avatar: "👩‍🎓"
  },
  {
    name: "Mike R.",
    role: "NFT Creator",
    content: "My community loves the simple links for minting and airdrops. Engagement skyrocketed!",
    avatar: "🎨"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="phantom-text-primary text-3xl font-bold mb-4">
            Loved by the Community
          </h2>
          <p className="phantom-text-secondary text-lg max-w-2xl mx-auto">
            See what developers and users are saying about EthLinks
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:scale-105 transition-transform duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center text-2xl mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="phantom-text-primary font-semibold">
                    {testimonial.name}
                  </h4>
                  <p className="phantom-text-secondary text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
              <p className="phantom-text-secondary text-sm italic">
                "{testimonial.content}"
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}