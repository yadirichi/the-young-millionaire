import Policy from "@/components/Policy";
import Link from "next/link";

export const metadata = { title: "Terms of Service" };
const sections = [
  ["Using our services",
    "These terms apply when you use our website, games, learning materials or programmes. Read the specific offer, enrolment conditions or school agreement before taking part. If you act for an organisation, you must have authority to make commitments on its behalf.",
    "Young learners are welcome. If you are under 18, involve a parent or guardian before enrolling, applying, making payments or sharing information. School participation must follow the permissions agreed with the school and families."],
  ["Financial education",
    "Lessons, simulations and examples teach general skills. They cannot account for your personal circumstances. A game score, certificate or completed course carries no promise of earnings, investment returns, funding or employment. Seek qualified advice before acting on a financial decision."],
  ["Courses and accounts",
    <>Payhip hosts our courses. Check the listing for price, currency, access period, prerequisites and included support. Payhip’s platform conditions apply when you create an account or enrol. Read our <Link href="/privacy">Privacy Policy</Link> for how information moves between us.</>,
    "Keep login details private and report unauthorised access promptly. Use your own account. If a course becomes unavailable, contact us with the course name and your order reference so we can investigate access or another remedy."],
  ["Donations and fundraising",
    <>Give only with a payment method you are authorised to use. Review the amount, currency, fees and frequency before confirming on Selar. Gifts support our mission and confer no equity, repayment, influence over student selection or automatic right to publicity. We make no promise of tax relief. See our <Link href="/refunds">Refund Policy</Link>.</>,
    "Campaign budgets are estimates. Unless the appeal specifies a restriction or we accept one in writing, funds may support programme delivery and related operating costs. Agree any conditions with us before sending money."],
  ["School programmes",
    "An invitation is a request. Before confirming dates, we ask schools to agree on facilities, supervision, accessibility, permissions, safeguarding contacts and costs. School staff should remain present and follow the agreed child protection procedures. Attendance does not authorise publicity or individual contact by sponsors."],
  ["Volunteers and safety",
    "Applying does not guarantee placement or paid work. Roles may require references, training and screening. Volunteers must follow programme supervision rules, respect confidentiality and avoid private messaging, requests for money, unsupervised meetings or sharing identifiable images of learners.",
    "Report concerns to the designated school or programme lead promptly. You can also choose Safeguarding on our contact form to request a private conversation. Leave identifying details out of the form."],
  ["Partners and sponsors",
    "An enquiry or donation creates no agency, endorsement or exclusive relationship. Confirm deliverables, budgets, reporting, cancellation, data responsibilities and use of names or logos in a signed agreement. That agreement governs conflicting project-specific terms. Sponsors receive no automatic access to learner records."],
  ["Materials and conduct",
    "We and our licensors retain rights in course content, artwork and games. You may use materials for personal learning or as permitted by a classroom licence. Ask permission before republishing, selling, recording or distributing them unless the law allows your use.",
    "Do not harass others, impersonate staff, collect learner information, interfere with access or bypass account controls. We may restrict access to protect participants or investigate misuse. Contact us to request review of a restriction."],
  ["Disputes and remedies",
    "Nigerian law governs these terms, subject to mandatory protections that apply where you live. Contact us with the issue and the outcome you seek. You may still approach a competent court or regulator. Nothing here excludes liability or limits remedies where the law prohibits doing so."],
];
export default function Terms() {
  return <Policy title={metadata.title} topic="General enquiry" summary="These terms explain what learners, families, schools, volunteers, donors and partners can expect when working with The Young Millionaire Development Network." sections={sections}/>;
}
