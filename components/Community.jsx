import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

export function Action({ href, children }) {
  return <Link href={href} className="inline-flex items-center justify-center gap-3 rounded-full bg-amber-300 px-6 py-4 font-bold text-stone-950 transition hover:bg-amber-400">
    {children} <FaArrowRight aria-hidden />
  </Link>;
}

export function Community({ label, title, accent, intro, action, photo, photoLoading, alt, children }) {
  return <div className="bg-[#F4EFE6] text-[#21160e]">
    <header className="bg-[#1A120C] bg-[radial-gradient(ellipse_at_right_bottom,#724018,transparent_68%)] px-6 pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[.22em] text-amber-300"><span className="h-0.5 w-10 bg-current"/>{label}</p>
          <h1 className="text-4xl font-extrabold leading-[1.13] tracking-tight text-white sm:text-5xl xl:text-6xl">{title} <span className="block text-amber-300">{accent}</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-stone-200">{intro}</p>
          {action && <div className="mt-8">{action}</div>}
        </div>
        <div className={`relative mx-auto w-full rotate-2 rounded-[2rem] bg-amber-300 ${photo.height > photo.width ? "max-w-sm" : "max-w-lg"}`}>
          <Image
            src={photo}
            loading={photoLoading}
            alt={alt}
            sizes={photo.height > photo.width ? "(max-width: 432px) 85vw, 384px" : "(max-width: 560px) 88vw, 512px"}
            className="h-auto w-full -translate-x-2 -translate-y-2 -rotate-3 rounded-[2rem]"
          />
        </div>
      </div>
    </header>
    <div className="relative mx-auto -mt-12 max-w-6xl px-5 pb-24 xl:px-0">{children}</div>
  </div>;
}
