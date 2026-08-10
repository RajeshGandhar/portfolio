import SectionContainer from "../../components/SectionContainer";

const products = [
  {
    name: "Daily Clean",
    note: "A gentle herbal cleanser that clears impurities without stripping moisture.",
  },
  {
    name: "Glow Repair",
    note: "Nourishing blend to brighten tone and support natural skin recovery.",
  },
  {
    name: "Deep Detox",
    note: "Targeted detox facial to reduce buildup and refresh overall texture.",
  },
];

export default function SolutionSection() {
  return (
    <SectionContainer id="solution" className="bg-white">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#1F5D3B]/65">
          Solution
        </p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          One simple herbal system for clean, balanced, glowing skin.
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((item) => (
          <article
            key={item.name}
            className="rounded-2xl border border-[#1F5D3B]/10 p-6 transition hover:border-[#1F5D3B]/25"
          >
            <h3 className="text-xl font-semibold">{item.name}</h3>
            <p className="mt-3 text-[#1F5D3B]/75">{item.note}</p>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
