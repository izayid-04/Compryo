import type { Metadata } from "next";
import { PageContent } from "@/components/PageContent";

export const metadata: Metadata = {
  title: "Compryo — Compresseur d'images dans le navigateur",
  description:
    "Compresse et redimensionne tes images directement dans le navigateur. Aucun upload, 100% privé, 100% gratuit.",
};

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center">
      <main className="flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-12 sm:px-6 sm:py-16">
        <PageContent />
      </main>
    </div>
  );
}
