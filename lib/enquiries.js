const identity = [
  { name: "name", label: "Full name", autoComplete: "name", max: 100 },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", max: 254 },
  { name: "location", label: "City and state", max: 120 },
  { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel", optional: true, max: 30 },
];

export const forms = {
  contact: [
    ...identity,
    { name: "topic", label: "How can we help?", options: ["General enquiry", "Invite To School", "Partnership", "Monthly giving", "Donation or refund", "Course support", "Privacy", "Safeguarding"] },
    { name: "organisation", label: "School or organisation (optional)", optional: true, max: 150 },
    { name: "message", label: "Your message", max: 3000 },
  ],
  volunteer: [
    ...identity,
    { name: "role", label: "Where would you like to help?", options: ["Mentoring", "Workshop facilitation", "Event logistics", "Design and storytelling", "Fundraising", "Other"] },
    { name: "availability", label: "Availability (days and hours)", max: 150 },
    { name: "message", label: "Why would you like to volunteer? Tell us about any relevant skills or experience.", max: 3000 },
  ],
};
