"use client";

import { useState } from "react";

interface ClientLogo {
  name: string;
  src: string;
}

const CORPORATE_CLIENTS: ClientLogo[] = [
  { name: "APM Terminals", src: "/images/clients/apm-terminals.png" },
  { name: "C&I Leasing Nigeria", src: "/images/clients/ci-leasing.png" },
  { name: "PZ Cussons", src: "/images/clients/pz-cussons.png" },
  { name: "Maersk Nigeria Ltd", src: "/images/clients/maersk.png" },
  { name: "UTL Trustees", src: "/images/clients/utl-trustees.png" },
];

function LogoItem({ client }: { client: ClientLogo }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex h-16 shrink-0 items-center justify-center px-2">
      {!imgError ? (
        <img
          src={client.src}
          alt={`${client.name} logo`}
          onError={() => setImgError(true)}
          className="max-h-11 w-auto max-w-[165px] object-contain transition duration-300 hover:scale-105"
        />
      ) : (
        <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-brand-charcoal/80">
          {client.name}
        </span>
      )}
    </div>
  );
}

export function ClientMarquee() {
  // Duplicating the list inside each half prevents gaps on wide monitors
  const logoGroup = [...CORPORATE_CLIENTS, ...CORPORATE_CLIENTS];

  return (
    <section className="border-b border-brand-border bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
          Our Corporate Clients
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-4xl">
          Trusted by leading fleets
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-brand-slate sm:text-base">
          Maintaining corporate fleets and private vehicles across Lagos with reliable turnaround.
        </p>
      </div>

      {/* Edge-Faded Infinite Marquee */}
      <div className="relative mx-auto mt-10 max-w-7xl overflow-hidden">
        {/* Left & Right Soft White Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28" />

        <div className="animate-marquee flex w-max items-center">
          {/* Track Half 1 */}
          <div className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20">
            {logoGroup.map((client, idx) => (
              <LogoItem key={`a-${client.name}-${idx}`} client={client} />
            ))}
          </div>

          {/* Track Half 2 (Exact Duplicate for Seamless Loop) */}
          <div
            className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20"
            aria-hidden="true"
          >
            {logoGroup.map((client, idx) => (
              <LogoItem key={`b-${client.name}-${idx}`} client={client} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
