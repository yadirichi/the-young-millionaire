import Policy from "@/components/Policy";

export const metadata = { title: "Privacy Policy" };
const sections = [
  ["Who handles your information",
    <>The Young Millionaire Development Network in Nigeria is responsible for information we decide to collect and use. This notice covers our site, outreach and records we receive from partners. We apply the <a href="https://ndpc.gov.ng/wp-content/uploads/2024/03/Nigeria_Data_Protection_Act_2023.pdf">Nigeria Data Protection Act 2023</a> where applicable. Schools and platforms may have independent responsibilities for their records.</>],
  ["Enquiries and volunteering",
    "We ask for your name, email, city and state, message and chosen topic or role. Phone and organisation are optional. Volunteers also provide availability and relevant experience. We use these details with your consent to respond, assess applications and arrange follow-up. Withdrawing consent may mean we cannot proceed.",
    "Our server sends submissions through Resend to our team’s email inbox. The form does not create a separate application database. Emails and service delivery records may remain with our providers. Submitting a form does not subscribe you to marketing."],
  ["Schools, mentors and children",
    "Schools and families may supply attendance details, age groups, guardian contacts and permission records. Workshop activities and mentoring may generate goals, feedback and progress notes. We use these to deliver sessions, support learners, assess outcomes and respond to safety concerns.",
    "We ask schools to share only what the activity needs through an agreed channel. Where consent is required for a child, we seek and verify permission from a parent or legal guardian. We seek separate permission for identifiable stories, photographs or videos. Declining publicity does not prevent participation.",
    "We use group-level reporting for sponsors unless a separate lawful arrangement permits identifiable disclosure. Parents and guardians can contact us about a child’s records or request removal of published material we control. Please request a private follow-up without naming a child on the form."],
  ["Courses and newsletters",
    <>Payhip hosts course enrolment, accounts and course access. It processes details such as your email, purchases and account activity under its <a href="https://payhip.com/privacy">Privacy and Cookies Policy</a>. We may receive enrolment, order or progress information through its seller tools to deliver courses, assist learners and resolve billing questions. We are responsible for our use of those records.</>,
    "For account settings and platform cookies, use Payhip’s controls. For records we hold, contact us directly. If you subscribe to updates, we use your email for that choice. Unsubscribe using the message link or contact us."],
  ["Donors and organisations",
    "Selar and its payment providers handle donation checkout. We may receive your name, contact details, transaction reference, amount, currency, date and status. We use them to reconcile funds, acknowledge gifts, handle disputes and meet accounting obligations. Enter payment credentials only at checkout.",
    "For partnerships we may retain business contacts, agreements, budgets and reports to manage commitments and document use of funds. We seek permission before publicly identifying individual donors."],
  ["Site visits and third parties",
    "Our hosting services may process IP addresses, device or browser details, requested pages and timestamps for delivery, diagnostics and abuse prevention. The form endpoint can temporarily count requests by IP to reduce spam.",
    "The projects page embeds YouTube. Loading embedded content may send technical information to the provider and allow it to use cookies. External course, donation and social sites apply their own notices. You can manage cookies in your browser, though blocking some may affect sign-in or checkout."],
  ["Legal grounds and sharing",
    "Depending on the activity, we rely on consent, steps requested before a contract, performance of a contract, legal obligations or legitimate interests such as securing our services where your rights do not override those interests. We may act to protect vital interests in an emergency.",
    "We share relevant information with staff, authorised mentors, schools, service providers or professional advisers as needed for their roles, and authorities where lawfully required. We do not sell personal data. Providers may process information outside Nigeria. Where required we use an appropriate transfer basis, such as adequate protection or contractual safeguards. Ask us for details of a specific transfer."],
  ["Retention and security",
    "We keep enquiries through resolution and necessary follow-up, and applications through selection and placement. We review programme records after reporting and safeguarding needs end. Agreements and financial records may need to remain for statutory accounting, audit and legal claims. When no longer necessary, records should be deleted or anonymised.",
    "We limit access by role and use server-side credentials for email delivery. No online channel guarantees complete security. If you suspect an unintended disclosure, contact us promptly. We assess incidents and notify affected people and regulators as required."],
  ["Your choices and complaints",
    <>Choose Privacy on the contact form. You can request access, correction, deletion, restriction or a portable copy, object to processing, withdraw consent for future use or ask for human review of a significant automated decision where applicable. We may verify your identity or authority and explain any legal limits on your request. You may also complain to the <a href="https://ndpc.gov.ng/">Nigeria Data Protection Commission</a>.</>],
];
export default function Privacy() {
  return <Policy title={metadata.title} topic="Privacy" summary="How we use information from learners, families, schools, volunteers, donors and partners, and how you can exercise your rights." sections={sections}/>;
}
