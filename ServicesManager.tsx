"use client";

import React from "react";

export interface AdminService {
  id: string;
  category: string;
  nameEn: string;
  priceInr: number;
  durationMin: number;
  active: boolean;
}

interface Props {
  services: AdminService[];
  onToggleActive: (id: string, active: boolean) => void;
  onDelete: (id: string) => void;
}

export function ServicesManager({ services, onToggleActive, onDelete }: Props) {
  return (
    <div className="space-y-2">
      {services.map((s) => (
        <div
          key={s.id}
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#141416] p-3.5"
        >
          <div>
            <p className="font-medium text-[#F5F2EB]">{s.nameEn}</p>
            <p className="text-xs text-[#CFC8BA]">
              {s.category} • ₹{s.priceInr} • {s.durationMin} min
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleActive(s.id, !s.active)}
              className="rounded-lg border border-[#DFB775]/40 px-3 py-1 text-xs text-[#DFB775]"
            >
              {s.active ? "Active" : "Hidden"}
            </button>
            <button
              type="button"
              onClick={() => onDelete(s.id)}
              className="rounded-lg border border-red-500/40 px-3 py-1 text-xs text-red-300"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
