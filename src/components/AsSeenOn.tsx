import { NetworkLogo } from "@/components/NetworkLogo";
import { asSeenOnNetworks } from "@/config/site";

export function AsSeenOn() {
  const sequence = [
    ...asSeenOnNetworks,
    ...asSeenOnNetworks,
    ...asSeenOnNetworks,
    ...asSeenOnNetworks,
  ];
  const loop = [...sequence, ...sequence];

  return (
    <div className="bg-[#1E3A8A] text-white">
      <div
        className="marquee overflow-hidden border-y border-white/10 py-3.5"
        aria-label="As seen on ABC, NBC, FOX, and CBS"
      >
        <div className="flex items-center">
          <p className="relative z-10 shrink-0 bg-[#1E3A8A] px-4 text-xs font-semibold uppercase tracking-[0.18em] sm:px-6 sm:text-sm">
            As seen on →
          </p>
          <div className="min-w-0 flex-1 overflow-hidden">
            <div className="marquee-track items-center gap-12 px-6">
              {loop.map((network, index) => (
                <span
                  key={`${network}-${index}`}
                  className="flex items-center gap-12 whitespace-nowrap"
                >
                  <NetworkLogo network={network} />
                  <span aria-hidden="true" className="text-blue-200">
                    ·
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
