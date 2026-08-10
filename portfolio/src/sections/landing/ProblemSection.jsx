import SectionContainer from "../../components/SectionContainer";

const concerns = [
  "Irritation from synthetic ingredients",
  "Dull, tired skin after daily stress",
  "Complex routines that are hard to follow",
];

export default function ProblemSection() {
  return (
    <SectionContainer id="problem" className="border-y border-[#1F5D3B]/10 bg-white">
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#1F5D3B]/65">
            Problem
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Most skincare routines feel too harsh or too complicated.
          </h2>
        </div>
        <div className="grid gap-4 lg:col-span-3">
          {concerns.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-[#1F5D3B]/10 bg-[#F5F1E8] p-5 text-base"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
