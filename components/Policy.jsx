import Link from "next/link";

export default function Policy({ title, summary, sections, topic }) {
  return <article className="bg-[#F4EFE6] text-[#21160e]">
    <header className="bg-[#1A120C] px-6 pt-40 pb-16 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="mb-5 text-sm font-bold tracking-widest text-amber-300 uppercase">Updated 23 December 2026</p>
        <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-200">{summary}</p>
      </div>
    </header>
    <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-12 lg:grid-cols-[17rem_1fr]">
      <nav aria-label="On this page" className="space-y-3 text-sm lg:sticky lg:top-28">
        {sections.map(([name],i) => <a key={name} className="block font-semibold hover:underline" href={`#section-${i+1}`}>{i+1}. {name}</a>)}
      </nav>
      <div className="space-y-10 rounded-3xl bg-white p-6 leading-8 md:p-12 [&_a]:text-amber-900 [&_a]:underline">
        {sections.map(([name,...body],i) => <section key={name} id={`section-${i+1}`} className="scroll-mt-28 space-y-3">
          <h2 className="text-xl font-bold">{i+1}. {name}</h2>
          {body.map((paragraph,j) => <p key={j}>{paragraph}</p>)}
        </section>)}
        <p className="border-t border-stone-200 pt-6">Questions or requests? <Link href={`/contact-us?subject=${encodeURIComponent(topic)}`}>Contact The Young Millionaire Development Network</Link> (RC 8354314). We publish revisions here with a new date and will communicate material changes directly where required.</p>
      </div>
    </div>
  </article>;
}
