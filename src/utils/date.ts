export function formatDateTime(timestamp: string, locale: string = "pt-BR") {
  const date = new Date(timestamp);

  const formattedDate = date.toLocaleDateString(locale);

  const formattedTime = date.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
  });

  return { date: formattedDate, time: formattedTime };
}