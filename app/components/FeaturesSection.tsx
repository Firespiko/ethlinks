import Card from "./Card";

const features = [
  {
    icon: "🔗",
    title: "Shareable Links",
    description: "Create short, shareable links for any smart contract interaction"
  },
  {
    icon: "⚡",
    title: "Instant Execution",
    description: "Users can execute transactions with just one click"
  },
  {
    icon: "🔒",
    title: "Secure & Trustless",
    description: "No middlemen. All transactions are signed directly by users"
  },
  {
    icon: "🌐",
    title: "Web3 Native",
    description: "Built for the decentralized web with Ethereum at its core"
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="phantom-text-primary text-3xl font-bold mb-4">
            Why Choose EthLinks?
          </h2>
          <p className="phantom-text-secondary text-lg max-w-2xl mx-auto">
            We make Web3 accessible to everyone by simplifying complex blockchain interactions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">{feature.icon}</span>
              </div>
              <h3 className="phantom-text-primary text-lg font-semibold mb-2">
                {feature.title}
              </h3>
              <p className="phantom-text-secondary text-sm">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}