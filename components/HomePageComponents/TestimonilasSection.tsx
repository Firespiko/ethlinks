// app/components/homepage/TestimonialsSection.tsx
const testimonials = [
  { name: 'Alex K.', role: 'NFT Creator', text: 'My collectors mint with one click.' },
  { name: 'Priya M.', role: 'DeFi User', text: 'Sending tokens from Twitter DMs? Game-changer.' },
  { name: 'Jordan L.', role: 'Web3 Dev', text: 'Cut onboarding drop-off by 70%. Built our entire flow around Linkio and saw massive adoption.' },
  { name: 'Sam T.', role: 'DAO Member', text: 'Voting via Discord link is seamless.' },
  { name: 'Lena R.', role: 'Crypto Newbie', text: 'I finally understand how to send ETH — just clicked a link!' },
  { name: 'Dev Team', role: 'Early Adopter', text: 'Built our entire onboarding around Linkio. Zero friction for users.' },
];

export default function TestimonialsSection() {
  return (
      <section className="mb-24">
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 ">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="phantom-card glass-card p-6 break-inside-avoid mx-[5px] "
                  style={{
                    // Slightly random height variation for organic feel
                    minHeight: i % 3 === 0 ? '160px' : i % 3 === 1 ? '200px' : '180px', padding: '50px'
                  }}
                >
                  <p className="phantom-text-secondary mb-4 italic">“{t.text}”</p>
                  <div>
                    <p className="phantom-text-primary font-semibold">{t.name}</p>
                    <p className="phantom-text-secondary text-sm">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
  );
}