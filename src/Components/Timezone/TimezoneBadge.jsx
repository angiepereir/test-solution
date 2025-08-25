import React from "react";

function getGmtOffset() {
  const offsetMin = new Date().getTimezoneOffset() * -1;
  const sign = offsetMin >= 0 ? "+" : "-";
  const hh = String(Math.trunc(Math.abs(offsetMin) / 60)).padStart(2, "0");
  const mm = String(Math.abs(offsetMin) % 60).padStart(2, "0");
  return `GMT${sign}${hh}:${mm}`;
}

export default function TimezoneBadge() {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const gmt = getGmtOffset();

  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <span>{timeZone}</span>
      <span>({gmt})</span>
    </div>
  );
}
