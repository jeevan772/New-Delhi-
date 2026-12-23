"use client";

import React from "react";

interface Props {
  salonName: string;
  onSaveNotice?: () => void;
}

export function ContentEditor({ salonName, onSaveNotice }: Props) {
  return (
    <div className="rounded-xl border border-[#DFB775]/20 bg-[#141416] p-5 text-sm text-[#CFC8BA]">
      <p className="font-semibold text-[#DFB775]">Content Storage (Prisma Postgres)</p>
      <p className="mt-1">
        Live branding &amp; announcement edits for <strong className="text-[#F5F2EB]">{salonName}</strong> are persisted safely in the database via the <code className="text-[#DFB775]">SalonSetting</code> table instead of read-only JSON files.
      </p>
      {onSaveNotice && (
        <button
          type="button"
          onClick={onSaveNotice}
          className="mt-3 rounded-lg bg-[#DFB775] px-4 py-1.5 text-xs font-semibold text-[#0B0B0C]"
        >
          Refresh Content
        </button>
      )}
    </div>
  );
}
