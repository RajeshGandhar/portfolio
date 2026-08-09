import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
        {/* Grid background */}
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />

        {/* Radial glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(168,255,62,0.05) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 text-center px-6">
          {/* Giant 404 */}
          <p className="font-mono text-[120px] sm:text-[180px] font-bold text-gradient leading-none select-none">
            404
          </p>

          <h1 className="heading-md text-[#f0f4f8] mb-3 -mt-2">
            Page not found.
          </h1>
          <p className="text-sm text-[#8b95a1] mb-8 max-w-sm mx-auto leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved.
          </p>

          <Button variant="primary" size="lg" asChild>
            <Link href="/">&larr; Back to Home</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
