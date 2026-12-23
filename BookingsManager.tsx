"use client";

import React from "react";
import { buildWhatsAppBookingLink } from "@/lib/whatsapp";

export interface AdminBooking {
  id: string;
  refCode: string;
  clientName: string;
  phone: string;
  date: string;
  timeSlot: string;
  status: string;
  priceInr: number;
  service?: { nameEn: string };
}

interface Props {
  bookings: AdminBooking[];
  onStatusChange: (id: string, status: string) => void;
  onDelete: (id: string) => void;
}

export function BookingsManager({ bookings, onStatusChange, onDelete }: Props) {
  return (
    <div className="space-y-3">
      {bookings.length === 0 ? (
        <p className="rounded-xl border border-white/10 bg-white/5 p-6 text-center text-sm text-[#CFC8BA]">
          No bookings found yet.
        </p>
      ) : (
        bookings.map((b) => {
          const waUrl = buildWhatsAppBookingLink({
            clientName: b.clientName,
            phone: b.phone,
            refCode: b.refCode,
            serviceName: b.service?.nameEn || "Salon Service",
            date: b.date,
            timeSlot: b.timeSlot,
            priceInr: b.priceInr,
            status: b.status,
          });
          return (
            <div
              key={b.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-[#DFB775]/20 bg-[#141416] p-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-semibold text-[#F5F2EB]">
                  {b.clientName} <span className="text-xs text-[#DFB775]">({b.refCode})</span>
                </p>
                <p className="text-xs text-[#CFC8BA]">
                  {b.service?.nameEn || "Service"} • {b.date} at {b.timeSlot} • ₹{b.priceInr}
                </p>
                <p className="text-xs text-[#9E9789]">Phone: {b.phone}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={b.status}
                  onChange={(e) => onStatusChange(b.id, e.target.value)}
                  className="rounded-lg border border-white/15 bg-[#0B0B0C] px-2.5 py-1.5 text-xs text-[#F5F2EB]"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-500"
                >
                  Send WhatsApp Confirmation
                </a>
                <button
                  type="button"
                  onClick={() => onDelete(b.id)}
                  className="rounded-lg border border-red-500/40 px-3 py-1.5 text-xs text-red-300 hover:bg-red-500/10"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
