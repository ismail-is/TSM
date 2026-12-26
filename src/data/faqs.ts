export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Are you available at night?",
    answer: "Yes, we take bookings 24/7.",
  },
  {
    question: "How do I book?",
    answer: "Call, WhatsApp or use the form on this site.",
  },
  {
    question: "Do you do outstation trips?",
    answer:
      "Yes, including Coorg, Udupi, Dharmasthala, Mysore, Bangalore and Goa.",
  },
  {
    question: "Do you pick up from Mangalore airport?",
    answer: "Yes, pickup and drop at IXE.",
  },
  {
    question: "How much is the fare?",
    answer:
      "It depends on distance and vehicle. Send your trip details and we confirm the fare before you travel.",
  },
];
