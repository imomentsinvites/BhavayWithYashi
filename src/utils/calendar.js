
const weddingTitle = "Wedding of Bhavay & Yashi";
const weddingDetails =
  "Wedding ceremony of Bhavay Arora & Yashi Saini.";

const startDate = "20270118T043000Z";
const endDate = "20270118T183000Z";
const weddingLocation = "Orana Aurnum, Mayapuri, New Delhi";

export function openGoogleCalendar() {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: weddingTitle,
    dates: `${startDate}/${endDate}`,
    details: weddingDetails,
    location: weddingLocation,
  });

  window.open(
    `https://calendar.google.com/calendar/render?${params.toString()}`,
    "_blank",
    "noopener,noreferrer"
  );
}

export function downloadIcsFile() {
  const escapeIcs = (value) =>
    value
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\n/g, "\\n");

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Bhavay Weds Yashi//Wedding Calendar//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `DTSTART:${startDate}`,
    `DTEND:${endDate}`,
    `SUMMARY:${escapeIcs(weddingTitle)}`,
    `DESCRIPTION:${escapeIcs(weddingDetails)}`,
    `LOCATION:${escapeIcs(weddingLocation)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], {
    type: "text/calendar;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "Bhavay-Weds-Yashi.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
