export function cn(...values) {
  return values.filter(Boolean).join(" ");
}

export function initials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "S";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function formatNumber(value) {
  return new Intl.NumberFormat("pt-BR").format(value);
}

export function pluralize(value, singular, plural) {
  return `${formatNumber(value)} ${value === 1 ? singular : plural}`;
}
