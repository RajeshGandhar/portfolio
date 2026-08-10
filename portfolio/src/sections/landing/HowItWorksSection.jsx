import SectionContainer from "../../components/SectionContainer";

const steps = [
  "Cleanse with Daily Clean every morning and evening.",
  "Apply Glow Repair daily to support brightness and repair.",
  "Use Deep Detox 2-3 times weekly for a deeper reset.",
];

export default function HowItWorksSection() {
  return (
    <SectionContainer id="how-it-works" className="bg-[#F5F1E8]">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#1F5D3B]/65">
          How it works
        </p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          A routine you can actually stick to.
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <div
            key={step}
            className="rounded-2xl bg-white p-6 ring-1 ring-[#1F5D3B]/10"
          >
            <p className="text-sm font-medium text-[#1F5D3B]/65">Step {index + 1}</p>
            <p className="mt-3 text-base text-[#1F5D3B]/80">{step}</p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
