import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import SlowedReverbTool from "@/components/tools/slowed-reverb/SlowedReverbTool";
import ToolSeo from "@/components/tools/slowed-reverb/ToolSeo";

export const metadata: Metadata = {
  title: "Slowed + Reverb",
  description:
    "Generator slowed + reverb gratis — upload lagu, atur speed, pitch, reverb, dan EQ langsung di browser. Tanpa upload ke server.",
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

export default function SlowedReverbPage() {
  return (
    <>
      <Suspense fallback={<ToolFallback />}>
        <SlowedReverbTool />
      </Suspense>
      <ToolSeo />
    </>
  );
}
