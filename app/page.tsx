import Link from "next/link";
import { AudioWaveform, FileArchive, FileStack, Orbit } from "lucide-react";

const TOOLS = [
  {
    href: "/slowed-reverb",
    icon: AudioWaveform,
    title: "Slowed + Reverb",
    description:
      "Pelankan tempo, atur pitch, reverb, dan EQ — semua diproses lokal di browser.",
  },
  {
    href: "/8d-audio",
    icon: Orbit,
    title: "8D Audio Converter",
    description:
      "Ubah lagu jadi audio spasial 8D — suara mengorbit mengelilingi kepala, plus reverb & EQ.",
  },
  {
    href: "/pdf-merge",
    icon: FileStack,
    title: "PDF Merger",
    description:
      "Gabungkan banyak file PDF jadi satu dokumen — atur urutan halaman dengan drag & drop.",
  },
  {
    href: "/pdf-compress",
    icon: FileArchive,
    title: "PDF Compressor",
    description:
      "Perkecil ukuran file PDF dengan memilih level kompresi — hasil tetap lokal di browser.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-6 pt-4">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Tools
        </h1>
        <p className="max-w-xl text-sm text-slate-500 dark:text-mist/80">
          Kumpulan tools yang berjalan sepenuhnya di browser — file kamu tidak
          pernah diupload ke server.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-brand/50 dark:border-line dark:bg-ink-900"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-brand-soft/10 dark:text-brand-soft">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {tool.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-mist/70">
                  {tool.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
