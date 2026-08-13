import { ACCEPTED_EXTENSIONS, FORMAT_EXTENSIONS } from "@/lib/constants";
import type { OutputFormat } from "@/types";

export function isImageFile(file: File): boolean {
  if (file.type.startsWith("image/")) return true;
  // Some OS/browser combos leave `type` empty for certain files (e.g. HEIC on
  // some setups); fall back to sniffing the extension.
  const lower = file.name.toLowerCase();
  return ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

export function getOutputFilename(originalName: string, format: OutputFormat): string {
  const base = originalName.replace(/\.[^./]+$/, "");
  return `${base}.${FORMAT_EXTENSIONS[format]}`;
}

/** Dedupe filenames within a single zip export, appending " (1)", " (2)", ... */
export function dedupeName(name: string, used: Set<string>): string {
  if (!used.has(name)) {
    used.add(name);
    return name;
  }
  const dot = name.lastIndexOf(".");
  const base = dot === -1 ? name : name.slice(0, dot);
  const ext = dot === -1 ? "" : name.slice(dot);
  let n = 1;
  let candidate = `${base} (${n})${ext}`;
  while (used.has(candidate)) {
    n += 1;
    candidate = `${base} (${n})${ext}`;
  }
  used.add(candidate);
  return candidate;
}
