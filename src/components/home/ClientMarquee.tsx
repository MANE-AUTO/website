"use client";

import { useState } from "react";
import Image from "next/image";

interface ClientLogo {
  name: string;
  src: string;
  width: number;
  height: number;
}

const CORPORATE_CLIENTS: ClientLogo[] = [
  { name: "APM Terminals", src: "/images/clients/apm-terminals.png", width: 253, height: 60 },
  { name: "C&I Leasing Nigeria", src: "/images/clients/ci-leasing.png", width: 200, height: 148 },
  { name: "Dubri Oil", src: "/images/clients/dubri-oil.png", width: 85, height: 91 },
  { name: "Maersk Nigeria Ltd", src: "/images/clients/maersk.png", width: 238, height: 58 },
  { name: "UTL Trustees", src: "/images/clients/utl-trustees.png", width: 187, height: 51 },
];

function LogoItem({
  client,
  duplicate = false,
}: {
  client: ClientLogo;
  /** Repeat used only to fill the scrolling track */
  duplicate?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      aria-hidden={duplicate || undefined}
      className={`flex h-12 shrink-0 items-center justify-center px-1.5 sm:h-16 sm:px-2 ${
        duplicate ? "motion-reduce:hidden" : ""
      }`}
    >
      {!imgError ? (
        <Image
          src={client.src}
          alt={`${client.name} logo`}
          width={client.width}
          height={client.height}
          sizes="165px"
          onError={() => setImgError(true)}
          className="max-h-9 w-auto max-w-[135px] object-contain transition duration-300 hover:scale-105 sm:max-h-11 sm:max-w-[165px]"
        />
      ) : (
        <span className="whitespace-nowrap text-sm font-extrabold tracking-tight text-brand-charcoal/80 sm:text-base">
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
    <section className="border-b border-brand-border bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-brand-red uppercase">
          Our Corporate Clients
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-4xl">
          Trusted by leading fleets
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm text-brand-slate sm:mt-3 sm:text-base">
          Maintaining corporate fleets and private vehicles across Lagos with reliable turnaround.
        </p>
      </div>

      {/* Edge-Faded Infinite Marquee */}
      <div className="relative mx-auto mt-7 max-w-7xl overflow-hidden sm:mt-10">
        {/* Left & Right Soft White Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-28" />

        <div className="animate-marquee flex w-max items-center motion-reduce:w-full motion-reduce:justify-center">
          {/* Track Half 1 */}
          <div className="flex shrink-0 items-center gap-10 pr-10 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0 sm:gap-20 sm:pr-20">
            {logoGroup.map((client, idx) => (
              <LogoItem
                key={`a-${client.name}-${idx}`}
                client={client}
                duplicate={idx >= CORPORATE_CLIENTS.length}
              />
            ))}
          </div>

          {/* Track Half 2 (Exact Duplicate for Seamless Loop) */}
          <div
            className="flex shrink-0 items-center gap-10 pr-10 motion-reduce:hidden sm:gap-20 sm:pr-20"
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
