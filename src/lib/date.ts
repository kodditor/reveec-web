import dayjs, { type ConfigType } from "dayjs";
import config from "@/config";

/**
 * Format a date with dayjs using the app default (`config.format.date`),
 * e.g. `formatDate('2026-02-01')` → `1 Feb, 2026`.
 */
export function formatDate(value: ConfigType, fmt: string = config.format.date): string {
  return dayjs(value).format(fmt);
}
