import JSZip from "jszip";
import { dedupeName } from "@/lib/file-utils";

export interface ZipEntry {
  name: string;
  blob: Blob;
}

export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // give the browser a moment to pick up the download before revoking
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadAsZip(
  entries: ZipEntry[],
  zipFilename = "compryo-images.zip"
): Promise<void> {
  const zip = new JSZip();
  const used = new Set<string>();
  for (const entry of entries) {
    zip.file(dedupeName(entry.name, used), entry.blob);
  }
  const zipBlob = await zip.generateAsync({ type: "blob" });
  triggerDownload(zipBlob, zipFilename);
}
