// "2026-12-25T14:05:00Z" -> "19:35" (user ke local time me, 24 ghante wala format)
export function formatMessageTime(date) {
  return new Date(date).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}
