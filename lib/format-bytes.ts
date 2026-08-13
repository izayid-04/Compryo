export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(
    Math.floor(Math.log(bytes) / Math.log(k)),
    units.length - 1
  );
  const value = bytes / Math.pow(k, i);
  return `${i === 0 ? value : value.toFixed(decimals)} ${units[i]}`;
}

export interface Savings {
  percent: number;
  isSmaller: boolean;
}

export function formatSavings(originalSize: number, compressedSize: number): Savings {
  if (originalSize === 0) return { percent: 0, isSmaller: true };
  const diff = originalSize - compressedSize;
  const percent = Math.round((Math.abs(diff) / originalSize) * 100);
  return { percent, isSmaller: diff >= 0 };
}
