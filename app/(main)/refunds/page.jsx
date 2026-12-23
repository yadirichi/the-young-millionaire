import Policy from "@/components/Policy";

export const metadata = { title: "Refund Policy" };
const sections = [
  ["How to make a request",
    "Choose Donation or refund on our contact form. Include the email used at checkout, payment date, amount, currency, transaction reference and reason. For a course, add its title and describe any access problem. Tell us whether you want access restored, a correction or a refund.",
    "Contact us promptly so we can trace the payment. Keep your receipt. Never send full card or bank details, passwords, PINs or one-time codes. If the charge is unfamiliar, notify your payment provider immediately as well."],
  ["Donations through Selar",
    "We normally treat a completed voluntary gift as final because funds may be committed to programme costs. We review duplicate charges, incorrect amounts, unauthorised payments and processing errors individually. For example, if a single gift was taken twice, we will check both references and seek to return the extra charge once verified.",
    "If an agreed restricted purpose becomes impossible, we will contact you to discuss a suitable alternative or return of funds in line with the appeal conditions and applicable law."],
  ["Monthly support",
    "A monthly giving enquiry creates no charge. If you set up recurring payments, follow the cancellation instructions in the provider’s confirmation or contact us before the next payment. Cancelling future payments does not automatically reverse earlier gifts. Report any payment collected after an effective cancellation."],
  ["Online courses on Payhip",
    "Free enrolments have no purchase price to refund. For paid courses, check the offer and refund conditions shown before payment. Contact us as the course provider even if Payhip issued your receipt.",
    "If you were charged twice, received the wrong course, cannot access a paid lesson or the course differs materially from its description, we will investigate and arrange a correction, restored access or an appropriate refund. For a change of mind, we consider the published offer, access already used and applicable cancellation rights. Refunded course access may end."],
  ["Programmes and partnerships",
    "School bookings, sponsorships, grants and in-kind contributions may involve materials already purchased or services already delivered. Check the written agreement for notice periods, rescheduling, eligible costs and return of unused funds. If we cancel, we will contact the organiser to discuss replacement dates or reimbursement for undelivered services."],
  ["Review and payment",
    "We may need proof of payment or confirmation from the original payer. We will explain our decision by email, including any partial amount and the reason for it. Approved refunds normally go back through the original payment method. Processing time depends on the platform and bank. Currency conversion can affect the amount shown on your statement.",
    "If a dispute is already open with your bank, tell us so we can coordinate with the processor. If a refund is missing, reply with the original reference so we can trace it."],
  ["If you disagree",
    <>Ask us to review the decision with any additional evidence. This policy preserves mandatory consumer rights and access to your payment provider’s dispute process. For unresolved consumer complaints in Nigeria, see the <a href="https://fccpc.gov.ng/consumers/complaint-handling/">FCCPC complaint procedure</a>.</>],
];
export default function Refunds() {
  return <Policy title={metadata.title} topic="Donation or refund" summary="A mistaken donation, a missing lesson and a cancelled school visit each need a different response. Here’s how to get help from our team." sections={sections}/>;
}
