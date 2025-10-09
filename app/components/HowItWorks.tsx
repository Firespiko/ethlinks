import Card from "./Card";

const steps = [
  {
    step: "1",
    title: "Configure Transaction",
    description: "Enter contract address, method, and parameters for your desired transaction"
  },
  {
    step: "2",
    title: "Generate Link",
    description: "Get a unique, shareable URL that encodes all transaction details"
  },
  {
    step: "3",
    title: "Share & Execute",
    description: "Share the link. Anyone can review and execute the transaction with one click"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="phantom-text-primary text-3xl font-bold mb-4">
            How It Works
          </h2>
          <p className="phantom-text-secondary text-lg max-w-2xl mx-auto">
            Three simple steps to create and share your first EthLink
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold phantom-text-accent">{step.step}</span>
              </div>
              <h3 className="phantom-text-primary text-lg font-semibold mb-2">
                {step.title}
              </h3>
              <p className="phantom-text-secondary text-sm">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}