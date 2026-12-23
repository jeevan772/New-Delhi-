"use client";

import React from "react";

export interface AuditLogEntry {
  id: string;
  action: string;
  entity: string;
  entityId?: string | null;
  actor: string;
  ipAddress?: string | null;
  createdAt: string;
}

interface Props {
  logs: AuditLogEntry[];
}

export function AuditLogsViewer({ logs }: Props) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#141416]">
      <table className="w-full min-w-[600px] text-left text-xs text-[#CFC8BA]">
        <thead className="border-b border-white/10 text-[11px] uppercase tracking-wider text-[#DFB775]">
          <tr>
            <th className="px-4 py-3">Time</th>
            <th className="px-4 py-3">Action</th>
            <th className="px-4 py-3">Entity</th>
            <th className="px-4 py-3">Actor</th>
            <th className="px-4 py-3">IP</th>
          </tr>
        </thead>
        <tbody>
          {logs.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-4 py-6 text-center text-[#9E9789]">
                No audit events recorded yet.
              </td>
            </tr>
          ) : (
            logs.map((log) => (
              <tr key={log.id} className="border-b border-white/5 last:border-0">
                <td className="px-4 py-2.5 whitespace-nowrap">
                  {new Date(log.createdAt).toLocaleString()}
                </td>
                <td className="px-4 py-2.5 font-medium text-[#F5F2EB]">{log.action}</td>
                <td className="px-4 py-2.5">
                  {log.entity}
                  {log.entityId ? ` (${log.entityId.slice(0, 8)})` : ""}
                </td>
                <td className="px-4 py-2.5">{log.actor}</td>
                <td className="px-4 py-2.5">{log.ipAddress || "—"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
