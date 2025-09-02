export function formatDateTime(timestamp: string, locale: string = "pt-BR") {
  const date = new Date(timestamp);

  const formattedDate = date.toLocaleDateString(locale);

  const formattedTime = date.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
  });

  return { date: formattedDate, time: formattedTime };
}

export function daysDifference(timestampz: string) {
  if (timestampz == null) return null;
  
  const targetDate = new Date(timestampz);
  const now = new Date();

  // zera as horas para comparar apenas datas
  const target = new Date(
    targetDate.getFullYear(),
    targetDate.getMonth(),
    targetDate.getDate()
  );
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffMs = target.getTime() - today.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  return diffDays;

  
}
