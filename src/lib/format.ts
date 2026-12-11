import { brand } from "@/config/brand.config";

export const formatPrice = (value: number) =>
  new Intl.NumberFormat(brand.currency.locale, {
    style: "currency",
    currency: brand.currency.code,
    maximumFractionDigits: 0,
  }).format(value);
