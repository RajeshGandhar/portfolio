import SectionContainer from "../../components/SectionContainer";
import vedaglowKit from "../../assets/vedaglow-kit.png";

export default function HeroSection() {
  return (
    <SectionContainer id="hero" className="pt-10 sm:pt-14">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-[#F5F1E8] px-4 py-1.5 text-sm font-medium">
            100% Herbal Skincare System
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Reset your skin naturally with VedaGlow
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#1F5D3B]/80 sm:text-lg">
            A modern, minimal 28-day skincare routine made with gentle herbal
            ingredients that help cleanse, repair, and detox without harsh
            chemicals.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#cta"
              className="rounded-full bg-[#1F5D3B] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#184b2f]"
            >
              Start your reset
            </a>
            <a
              href="#how-it-works"
              className="rounded-full border border-[#1F5D3B]/25 px-6 py-3 text-sm font-medium transition hover:border-[#1F5D3B]"
            >
              See how it works
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-[#1F5D3B]/10 bg-[#F5F1E8] p-3 shadow-sm">
          <img
            src={vedaglowKit}
            alt="VedaGlow 28-Day Skin Reset Kit with Daily Clean, Glow Repair and Deep Detox jars."
            className="h-full w-full rounded-2xl object-cover"
            loading="eager"
          />
        </div>
      </div>
    </SectionContainer>
  );
}
