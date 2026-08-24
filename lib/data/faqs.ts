export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  description?: string;
  items: FaqItem[];
}

export const faqGroups: FaqGroup[] = [
  {
    id: "sizing-fit",
    title: "Sizing & Fit",
    description: "Finding your size should be the easy part.",
    items: [
      {
        question: "How do I find my size when shopping online?",
        answer:
          "Every piece carries its own measurements in the listing — not just a letter or number, but the actual bust, waist and hip. Message us on WhatsApp with yours and we will tell you honestly whether it will fit, or which size to take.",
      },
      {
        question: "Can pieces be altered to fit me?",
        answer:
          "Yes — simple alterations (hems, taking in, strap adjustments) are done in-house within two to three working days, and the first minor alteration is complimentary on full-price pieces.",
      },
      {
        question: "Do you cater for petite and tall frames?",
        answer:
          "We do. A good share of our rail is chosen specifically for range, and anything that needs lengthening or shortening goes through our tailor first so it lands right the first time.",
      },
    ],
  },
  {
    id: "availability",
    title: "Availability & Reservations",
    description: "One-of-one pieces move quickly — here is how we help.",
    items: [
      {
        question: "Is every piece on the rail one-of-one?",
        answer:
          "Mostly, yes. We buy small — often a single piece per size — so the rail stays curated and your outfit stays yours. Where we can restock a favourite, we say so clearly on the piece.",
      },
      {
        question: "Can you hold an item for me?",
        answer:
          "We happily hold pieces for 48 hours at no charge — just message us the item and your name. For event deadlines, tell us the date and we will work backwards from it with you.",
      },
      {
        question: "How do I hear about new arrivals first?",
        answer:
          "New rails land weekly and go out on WhatsApp status and Instagram stories before they hit the floor. Ask us to add you to either list — it takes one message.",
      },
    ],
  },
  {
    id: "delivery-pickup",
    title: "Delivery & Pickup",
    description: "Pressed, wrapped and ready when you are.",
    items: [
      {
        question: "Do you deliver?",
        answer:
          "Yes — island-wide delivery within Lagos typically arrives next day, and nationwide delivery takes two to four working days. Every order leaves steamed, wrapped in tissue and boxed.",
      },
      {
        question: "Can I collect my order from the boutique?",
        answer:
          "Of course. Choose pickup at checkout and we will confirm by WhatsApp the moment your parcel is ready — usually the same day if items are on the rail.",
      },
      {
        question: "I have an event tomorrow. Is same-day possible?",
        answer:
          "Often, yes. Call or message us before midday and we will do everything short of running the delivery ourselves. It is genuinely our favourite kind of request.",
      },
    ],
  },
  {
    id: "returns-exchanges",
    title: "Returns & Exchanges",
    description: "Straightforward terms, no small print games.",
    items: [
      {
        question: "What is your return window?",
        answer:
          "Unworn pieces with tags attached can be returned within 7 days of delivery for a refund or store credit. Fit issues are exactly what our free first alteration is for — try us before returning.",
      },
      {
        question: "Can I exchange instead of returning?",
        answer:
          "Exchanges are always welcome within 14 days. If the piece you now want costs more, you simply pay the difference; if less, we refund the balance or hold it as credit.",
      },
      {
        question: "What about altered or sale pieces?",
        answer:
          "Altered pieces and sale items are final sale — this is how we keep our prices honest. Bridal and special orders are made just for you, so they follow the same rule.",
      },
    ],
  },
  {
    id: "payment",
    title: "Payment Options",
    description: "Pay how it suits you.",
    items: [
      {
        question: "Which payment methods do you accept?",
        answer:
          "Bank transfer, cards and cash in the boutique; secure card payments online. WhatsApp orders are confirmed with a transfer and a receipt — simple and traceable.",
      },
      {
        question: "Do you offer payment plans?",
        answer:
          "For pieces above ₦150,000 we offer a two-part plan — half to reserve, half on collection or dispatch. Bridal packages can be spread across three instalments.",
      },
      {
        question: "Is paying online safe?",
        answer:
          "Yes — payments are processed by a licensed provider and we never see or store your card details. You receive an order confirmation immediately after checkout.",
      },
    ],
  },
  {
    id: "custom-styling",
    title: "Custom Styling",
    description: "Considered outfits, built around you.",
    items: [
      {
        question: "Do you offer personal styling appointments?",
        answer:
          "We do — private hour-long sessions in the boutique, styled around one occasion or a season refresh. They are complimentary with any purchase, and there is never any pressure to buy.",
      },
      {
        question: "Can you source something specific for me?",
        answer:
          "Tell us the brief — colour, occasion, budget — and we will hunt through our suppliers and archive. Most sourcing requests are answered within a week, with photos before you commit.",
      },
      {
        question: "Do you handle bridal and aso-ebi groups?",
        answer:
          "Gladly. From a single bridal weekend to coordinated aso-ebi palettes for twenty guests, we manage sizing, alterations and timed pickups so nobody is ironing at midnight.",
      },
    ],
  },
];
