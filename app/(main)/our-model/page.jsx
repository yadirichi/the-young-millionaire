import photo from "@/public/bwari-outreach.png";
import { Action, Community } from "@/components/Community";

export const metadata = { title: "Our Model" };
const stages = [
  ["Find a school", "We work with public schools and youth groups in underserved Nigerian communities to identify students and plan a workshop around their needs."],
  ["Spend three days together", "Students practise making a budget, choosing between needs and wants, and finding ways to earn. What would you save if your transport fare went up tomorrow?"],
  ["Meet a mentor", "For three months, trained mentors help students set a money goal, check their savings and try out small business ideas."],
  ["Take the tools home", "A savings box gives each deposit a home. Worksheets and digital tools help students see how those deposits add up."],
  ["Measure progress", "We look at what students do differently. One student might save ₦500 regularly. Another might make their first sale and work out the profit."]
];

export default function Model() {
  return <Community photo={photo} photoLoading="eager" alt="The Young Millionaire school outreach in Bwari" label="Our model" title={
    <span className="@container block">
      <span className="block whitespace-nowrap text-[min(6.93cqi,2.5875rem)] leading-tight">Three days in class.</span>
    </span>
  } accent="Three months of mentoring." intro="A workshop starts the conversation. The real test comes when students decide what to do with their next ₦500." action={<Action href="/contact-us?subject=Invite+To+School">Invite us to your school</Action>}>
    <ol className="divide-y divide-stone-200 rounded-[2rem] bg-white px-7 shadow-sm md:px-14">
      {stages.map(([heading, body], i) => <li key={heading} className="grid gap-4 py-9 md:grid-cols-[5rem_1fr_1.5fr] md:items-center">
        <span className="font-heading text-3xl text-amber-700">0{i+1}</span>
        <h2 className="text-xl font-bold">{heading}</h2>
        <p className="leading-7 text-stone-700">{body}</p>
      </li>)}
    </ol>
    <div className="mt-10 flex flex-wrap items-center justify-center gap-6"><Action href="/volunteer">Become a mentor</Action><Action href="/donate">Support a workshop</Action></div>
  </Community>;
}
