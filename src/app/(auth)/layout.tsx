import { BrandMark } from "@/components/layout/brand-mark";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-canvas px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <BrandMark className="items-center" />
          <p className="mt-3 text-sm text-ink-secondary">1% Better. Every Day.</p>
        </div>
        {children}
        <p className="text-center text-[11px] tracking-[0.14em] text-ink-muted uppercase">
          Train · Nourish · Recover · Repeat
        </p>
      </div>
    </div>
  );
}
