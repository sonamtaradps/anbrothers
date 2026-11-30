"use client";

import { company } from "@/data/company";
import { cn } from "@workspace/ui/lib/utils";

const clientDetails: Record<string, { industry: string; location: string }> = {
  "Spectrum Dyes & Chemicals": { industry: "Chemicals", location: "Palsana, Surat" },
  "Garden Silk Mills": { industry: "Textiles", location: "Surat" },
  "NPICSL": { industry: "Engineering", location: "Jhagadia GIDC" },
  "Shree Technika": { industry: "Engineering", location: "Jhagadia" },
  "General Engineering": { industry: "Engineering", location: "Bharuch" },
  "Ravi Engineering": { industry: "Engineering", location: "Jhagadia" },
  "UMA Engineering Works": { industry: "Engineering", location: "Jhagadia GIDC" },
  "Adarsh Construction": { industry: "Construction", location: "Surat" },
  "Unique Enterprise": { industry: "Enterprise", location: "Surat" },
  "Unique Color Contractors": { industry: "Contractors", location: "Bharuch" },
};

// Helper to get display name for client
function getClientDisplayName(client: string): string {
  if (client.includes("Spectrum Dyes & Chemicals")) return "Spectrum Dyes";
  if (client.includes("Spectrum Auxichem")) return "Spectrum Auxichem";
  if (client.includes("Garden Silk Mills")) return "Garden Silk Mills";
  if (client.includes("Surat Textile Mills")) return "Surat Textile Mills";
  if (client.includes("NPICSL")) return "NPICSL";
  if (client.includes("Shree Technika")) return "Shree Technika";
  if (client.includes("General Engineering")) return "General Engineering";
  if (client.includes("Ravi Engineering")) return "Ravi Engineering";
  if (client.includes("UMA Engineering Works")) return "UMA Engineering Works";
  if (client.includes("Adarsh Construction")) return "Adarsh Construction";
  if (client.includes("Unique Enterprise")) return "Unique Enterprise";
  if (client.includes("Unique Color Contractors")) return "Unique Color Contractors";
  return client;
}

// Helper to find client details key
function findClientDetailsKey(client: string): string | null {
  if (client.includes("Spectrum Dyes & Chemicals") || client.includes("Spectrum Auxichem")) {
    if (client.includes("Dyes")) return "Spectrum Dyes & Chemicals";
    return "Spectrum Auxichem";
  }
  if (client.includes("Garden Silk Mills")) return "Garden Silk Mills";
  if (client.includes("Surat Textile Mills")) return "Surat Textile Mills";
  if (client.includes("NPICSL")) return "NPICSL";
  if (client.includes("Shree Technika")) return "Shree Technika";
  if (client.includes("General Engineering")) return "General Engineering";
  if (client.includes("Ravi Engineering")) return "Ravi Engineering";
  if (client.includes("UMA Engineering Works")) return "UMA Engineering Works";
  if (client.includes("Adarsh Construction")) return "Adarsh Construction";
  if (client.includes("Unique Enterprise")) return "Unique Enterprise";
  if (client.includes("Unique Color Contractors")) return "Unique Color Contractors";
  return null;
}

export default function ClientsShowcase() {
  return (
    <section className="w-full min-w-0 overflow-hidden py-12 md:py-16 bg-white scroll-mt-24" id="clients">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Some of Our Clients
            </h2>
            <p className="mt-3 text-xs uppercase tracking-wider text-teal-600 font-medium">
              TRUSTED ACROSS GUJARAT'S INDUSTRIAL CORRIDORS
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 w-full max-w-full min-w-0">
            {company.clients.map((client: string) => {
              const detailsKey = findClientDetailsKey(client);
              const detail: { industry: string; location: string } = detailsKey
                ? (clientDetails[detailsKey] ?? { industry: "Industrial", location: "Gujarat" })
                : { industry: "Industrial", location: "Gujarat" };
              const displayName = getClientDisplayName(client);
              return (
                <div
                  key={client}
                  className="group relative flex flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white p-4 md:p-5 shadow-sm hover:shadow-lg hover:border-teal-600/30 transition-all duration-300 pointer-events-auto w-full max-w-full min-w-0"
                >
                  <span className="text-sm md:text-base font-semibold text-teal-600 text-center leading-tight truncate max-w-[140px]">
                    {displayName}
                  </span>
                  <div className="text-center">
                    <p className="text-[11px] md:text-xs font-medium text-slate-600">{detail.industry}</p>
                    <p className="text-[10px] md:text-[11px] font-normal text-slate-400">{detail.location}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}