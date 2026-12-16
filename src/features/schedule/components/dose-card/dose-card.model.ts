export const formatMedicationCount = (count: number): string => {
  if (count <= 0) return "Nenhum remédio.";

  return `${count} remédio${count > 1 ? "s" : ""}`;
};
