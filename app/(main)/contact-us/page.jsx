import photo from "@/public/images/education-advocate.webp";
import { Community } from "@/components/Community";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata = { title: "Contact Us" };
export default async function Contact({searchParams}) {
  const {subject} = await searchParams;
  return <Community photo={photo} alt="An education advocate holding signs for quality education and decent work" label="Contact us" title="Let’s work" accent="together." intro="Invite us to your school, propose a partnership or ask about a course. If you’re planning an outreach, tell us where and when you’d like to host it.">
    <EnquiryForm kind="contact" topic={subject}/>
  </Community>;
}
