import photo from "@/public/images/outreach-team.webp";
import { Community } from "@/components/Community";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata = { title: "Volunteer" };
export default function Volunteer() {
  return <Community photo={photo} alt="Two members of The Young Millionaire outreach team holding development goal signs" label="Volunteer" title={<span className="block max-sm:whitespace-nowrap max-sm:text-[min(8.3vw,2.125rem)]">Share your time.</span>} accent="Mentor a teen." intro="Help a student stick to a savings goal over three months, lead a classroom exercise or organise a workshop behind the scenes. Tell us what fits your week.">
    <EnquiryForm kind="volunteer"/>
  </Community>;
}
