import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#080a0f] px-5 text-center text-[#eaf0f6]">
      <div className="relative mb-6 h-32 w-24">
        <Image
          src="/portrait/portrait-smiling-v5.webp"
          alt="Josiah smiling"
          fill
          sizes="96px"
          className="object-contain"
        />
      </div>

      <p className="font-mono text-xs text-[#4cc9ff]">404</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Wrong turn, nothing here.
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#8a96a3]">
        That page does not exist or moved somewhere else. Let’s head back to the
        main page.
      </p>

      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#eaf0f6] px-5 py-2.5 text-sm font-semibold text-[#080a0f] transition-colors hover:bg-[#4cc9ff] active:scale-[0.97]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back home
      </Link>
    </div>
  );
}
