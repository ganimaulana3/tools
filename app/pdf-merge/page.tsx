import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import PdfMergeTool from "@/components/tools/pdf-merge/PdfMergeTool";
import ToolSeo from "@/components/tools/pdf-merge/ToolSeo";

export const metadata: Metadata = {
  title: "PDF Merger",
  description:
    "Penggabung PDF gratis di browser — gabungkan banyak file PDF menjadi satu, atur urutannya, dan unduh hasilnya tanpa upload ke server.",
};

function ToolFallback() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 pb-6 pt-4">
      <div className="flex flex-col items-center gap-3 text-center">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-72" />
      </div>
      <Skeleton className="h-44 w-full rounded-2xl" />
    </div>
  );
}

export default function PdfMergePage() {
  return (
    <>
      <Suspense fallback={<ToolFallback />}>
        <PdfMergeTool />
      </Suspense>
      <ToolSeo />
    </>
  );
}
