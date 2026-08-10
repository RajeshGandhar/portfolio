import SectionContainer from "../../components/SectionContainer";

export default function CTASection() {
  return (
    <SectionContainer id="cta" className="bg-[#1F5D3B] text-white">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Start your 28-day VedaGlow skin reset today.
        </h2>
        <p className="mt-4 text-white/80">
          Minimal routine. Herbal ingredients. Real results that feel good on
          your skin.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-[#1F5D3B] transition hover:bg-[#F5F1E8]"
          >
            Get the kit
          </button>
          <button
            type="button"
            className="rounded-full border border-white/50 px-6 py-3 text-sm font-medium transition hover:border-white"
          >
            Talk to an expert
          </button>
        </div>
      </div>
    </SectionContainer>
  );
}
