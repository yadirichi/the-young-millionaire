import photo from "@/public/images/student-savings-kits.webp";
import Link from "next/link";
import { FaBookOpen, FaChalkboardUser, FaPiggyBank } from "react-icons/fa6";
import { Action, Community } from "@/components/Community";

export const metadata = { title: "Donate" };
export default function Donate() {
  return <Community photo={photo} alt="Two students holding Teen, But Rich savings boxes and guidebooks" label="Donate" title="Give a student" accent="a head start." intro="Help young Nigerians learn to budget, save and earn. Your gift supports financial education in public schools and rural communities." action={<Action href="https://selar.com/showlove/theyoungmillionaire">Donate on Selar</Action>}>
    <div className="grid gap-5 md:grid-cols-3">
      {[
        [FaBookOpen,"Guidebooks","Help us print financial literacy guides that students can take home and share with their families."],
        [FaChalkboardUser,"Workshops","Help bring facilitators into classrooms and train local mentors to stay involved after the workshop."],
        [FaPiggyBank,"Savings tools","Help put savings boxes and practical worksheets in students’ hands as they work towards their first goal."]
      ].map(([Icon,title,text]) => <section key={title} className="rounded-[2rem] bg-white p-8 shadow-sm">
        <Icon className="mb-6 text-4xl text-amber-600" aria-hidden/><h2 className="mb-3 text-xl font-bold">{title}</h2><p className="leading-7 text-stone-700">{text}</p>
      </section>)}
    </div>
    <section className="my-10 rounded-[2rem] bg-[#24190f] p-8 text-white md:p-12">
      <h2 className="text-2xl font-bold">Want to stay involved?</h2>
      <p className="my-5 max-w-2xl leading-7">Talk to us about monthly giving or sponsoring a school through your organisation. We can agree on the programme, budget and reporting before you give.</p>
      <div className="flex flex-wrap gap-4"><Action href="/contact-us?subject=Monthly+giving">Monthly giving</Action><Action href="/contact-us?subject=Partnership">Partner with us</Action></div>
    </section>
    <p className="text-center leading-7">Our 2025 plan aimed to reach 10,000 young Nigerians and distribute 1,500 books.<br/>
      <a className="underline" href="https://drive.google.com/file/d/1gwztZFMEbZmQE9dEBQwoPCf_5nWKTv1O/view?usp=sharing">View the 2025 budget</a> · <Link className="underline" href="/refunds">Donation refunds</Link>
    </p>
  </Community>;
}
