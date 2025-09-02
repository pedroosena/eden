export function convertWateringBenchmark(value): number | null{
    
  console.log(value)
  if (!value) return null;


  if (Array.isArray(value)) {
    return Math.round((value[0] + value[1]) / 2);
  }

  const cleaned = value.replace(/"/g, "");
  const [min, max] = cleaned.split("-").map(Number);

  if (!max) return min;

  return Math.round((min + max) / 2);
}