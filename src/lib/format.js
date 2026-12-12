const moneyFormatter = new Intl.NumberFormat("en-PK", {
  style: "currency",
  currency: "PKR",
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function formatMoney(amount) {
  return moneyFormatter.format(Number(amount));
}

export function formatDate(isoDate) {
  return dateFormatter.format(new Date(isoDate));
}