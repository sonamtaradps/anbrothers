"use client";

import { company } from "@/data/company";
import { cn } from "@workspace/ui/lib/utils";

const clientDetails: Record<string, { industry: string; location: string }> = {
  "Spectrum Dyes": { industry: "Chemicals", location: "Palsana, Surat" },
  "Garden Silk Mills": { industry: "Textiles", location: "Surat" },
  "NPICSL": { industry: "Engineering", location: "Jhagadia GIDC" },
  "Shree Technika": { industry: "Engineering", location: "Jhagadia" },
  "General Engineering": { industry: "Engineering", location: "Bharuch" },
  "Ravi Engineering": { industry: "Engineering", location: "Jhagadia" },
  "UMA Engineering": { industry: "Engineering", location: "Jhagadia GIDC" },
  "Adarsh Construction": { industry: "Construction", location: "Surat" },
  "Unique Enterprise": { industry: "Enterprise", location: "Surat" },
};

export default function ClientsShowcase() {
  return (
    <section className="w-full min-w-0 overflow-hidden py-12 md:py-16 bg-white" id="clients-showcase">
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
              const detail = clientDetails[client] || { industry: "Industrial", location: "Gujarat" };
              return (
                <div
                  key={client}
                  className="group relative flex flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white p-4 md:p-5 shadow-sm hover:shadow-lg hover:border-teal-600/30 transition-all duration-300 pointer-events-auto w-full max-w-full min-w-0"
                >
                  <span className="text-sm md:text-base font-semibold text-teal-600 text-center leading-tight">
                    {client.split(" ")[0]}
                    {client.split(" ").length > 1 && <span className="inline-block"> {client.split(" ").slice(1).join(" ")}</span>}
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