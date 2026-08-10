import SectionContainer from "../../components/SectionContainer";

const metrics = [
  { label: "users report softer skin", value: "91%" },
  { label: "noticed visible glow in 4 weeks", value: "87%" },
  { label: "prefer this over synthetic routines", value: "89%" },
];

export default function ResultsSection() {
  return (
    <SectionContainer id="results" className="bg-white">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#1F5D3B]/65">
          Results
        </p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          Visible improvement with consistent use.
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {metrics.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#1F5D3B]/10 p-6 text-center"
          >
            <p className="text-4xl font-semibold">{item.value}</p>
            <p className="mt-3 text-sm text-[#1F5D3B]/75">{item.label}</p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
