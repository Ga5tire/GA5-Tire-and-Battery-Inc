import { site } from "@/content/site";

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqCopy = {
  eyebrow: "Customer Support",
  title: "How Can We Help You?",
  subtitle:
    "Find answers about tire and battery purchases, shipping, service pricing and mobile battery installation appointments.",
} as const;

export const faqSections: readonly {
  title: string;
  items: readonly FaqItem[];
}[] = [
  {
    title: "About GA5 Tire & Battery",
    items: [
      {
        question: "Who is GA5 Tire & Battery?",
        answer:
          "GA5 Tire & Battery Inc. is a nationwide online tire and battery retailer based in Metro Detroit, Michigan. We offer competitive pricing, leading automotive brands, personalized customer support and convenient mobile battery installation in select service areas.",
      },
      {
        question: "Why should I shop with GA5?",
        answer:
          "Shop leading brands, compare pricing and get help with your order. Battery installation is available in eligible areas.",
      },
      {
        question: "Do you have a physical storefront?",
        answer:
          "GA5 sells online and can arrange battery installation in eligible areas. Customers can shop online without visiting a physical storefront.",
      },
      {
        question: "Do I have to live in Michigan to shop with GA5?",
        answer:
          "No. Customers nationwide can purchase eligible products for delivery. Our mobile battery installation services are available in select Metro Detroit communities.",
      },
    ],
  },
  {
    title: "Shopping for Tires",
    items: [
      {
        question: "What tire brands do you carry?",
        answer:
          "Our selection includes leading brands such as Michelin, Goodyear, Bridgestone, Continental, Pirelli, Cooper, Hankook, Kumho, General Tire, Falken and Dunlop, subject to availability. We offer options across different budgets and driving needs.",
      },
      {
        question: "How do I find the correct tire size for my vehicle?",
        answer:
          "Use our online tire search tool to search by vehicle or tire size. You can also find your vehicle's recommended tire size on the driver's door information sticker or in your owner's manual.",
      },
      {
        question: "What if I don't know which tires to purchase?",
        answer:
          "Contact our customer support team for assistance exploring suitable tire options based on your vehicle, driving habits, performance preferences and budget.",
      },
      {
        question: "Can I purchase just one tire instead of a complete set?",
        answer:
          "Yes. You may purchase individual tires or multiple tires, depending on availability. Contact our team if you need assistance selecting a compatible replacement.",
      },
      {
        question: "Do you sell both new and used tires?",
        answer:
          "Yes. GA5 offers new tires and select used tires, subject to inventory availability. Contact our team for information about available used tire sizes, condition and pricing.",
      },
      {
        question: "What if the tire I need is not listed online?",
        answer:
          "Submit a product request or contact our customer support team. We will check available inventory and assist you with pricing and ordering options.",
      },
    ],
  },
  {
    title: "Shopping for Batteries",
    items: [
      {
        question: "How do I know which battery fits my vehicle?",
        answer:
          "Provide your vehicle's year, make and model, or your battery group size if known. Our team can assist with identifying a compatible replacement based on your vehicle's requirements.",
      },
      {
        question: "How do I order a battery?",
        answer:
          "Visit our Shop Batteries page and submit a product request. Our team will assist you with battery selection, availability, pricing and delivery or battery installation options.",
      },
      {
        question: "Can batteries be shipped nationwide?",
        answer:
          "Contact GA5 for battery delivery availability before ordering. Options depend on battery type, destination and applicable carrier restrictions.",
      },
      {
        question: "What is a battery core charge?",
        answer:
          "A core charge is an additional charge associated with certain replacement batteries that encourages customers to return their old battery for recycling. Contact our team to confirm whether a core charge applies to your purchase.",
      },
      {
        question: "Do you offer battery testing and installation?",
        answer:
          "For battery installation, send your ZIP code and vehicle details through Shop Batteries. For testing questions, contact us first.",
      },
    ],
  },
  {
    title: "Ordering & Customer Support",
    items: [
      {
        question: "How do I purchase tires online?",
        answer:
          "Visit our Shop Tires page, search by vehicle or tire size, compare available brands and prices, select your desired quantity and add your tires to the shopping cart. Review available delivery and payment options before completing your purchase.",
      },
      {
        question: "How does the product request form work?",
        answer:
          "Submit your contact information and the product you need. Our team will review your request, confirm availability and pricing, and assist you with the next steps. Submitting a product request does not require payment or commit you to a purchase.",
      },
      {
        question: "Can I order over the phone?",
        answer: `Contact our customer support team at ${site.phone} for assistance with product selection and placing your order.`,
      },
      {
        question: "Can I change or cancel my order?",
        answer:
          "Contact our team as soon as possible. Changes and cancellations depend on whether your order has already been processed or shipped.",
      },
      {
        question: "What are your customer service hours?",
        answer:
          "Our operating hours are 8 AM to 8 PM, seven days a week.",
      },
      {
        question: "How can I contact customer support?",
        answer: `Call or text ${site.phone}, email ${site.email}, or visit our Contact Us page for assistance with products, orders, shipping, installation and other inquiries.`,
      },
    ],
  },
  {
    title: "Payments, Financing & Special Offers",
    items: [
      {
        question: "What payment methods do you accept?",
        answer:
          "Available payment methods are displayed at checkout or provided when your requested product and pricing have been confirmed.",
      },
      {
        question: "Do you offer financing or payment plans?",
        answer:
          "Contact GA5 to confirm whether financing or payment plans are available for your purchase. Any available options are subject to the provider's approval and terms.",
      },
      {
        question: "Do you offer discounts, coupons or manufacturer rebates?",
        answer:
          "Visit our Deals & Rebates page to explore available promotions, manufacturer incentives, seasonal discounts and special offers.",
      },
      {
        question: "How do manufacturer rebates work?",
        answer:
          "Manufacturer rebates are subject to individual eligibility requirements, purchase dates and redemption instructions. A mail-in rebate is generally claimed separately and is not an immediate discount in your shopping cart. Review the specific offer before purchasing and retain your proof of purchase.",
      },
      {
        question: "Can I combine multiple coupons or promotional offers?",
        answer:
          "Promotional eligibility and restrictions vary by offer. Please review the applicable terms or contact our team before completing your purchase.",
      },
    ],
  },
  {
    title: "Shipping, Returns & Warranties",
    items: [
      {
        question: "Where do you ship?",
        answer:
          "GA5 ships eligible tire orders to the lower 48 states. We can’t ship tires to Alaska, Hawaii or PO boxes. Please contact us to confirm battery delivery availability for your location.",
      },
      {
        question: "How much does shipping cost?",
        answer:
          "GA5 offers free tire shipping to the lower 48 states on eligible tire orders. Battery shipping and other delivery costs may vary. Review your order details before completing your purchase.",
      },
      {
        question: "How long will my order take to arrive?",
        answer:
          "Delivery times vary based on product availability, warehouse location, carrier schedules and destination.",
      },
      {
        question: "How can I track my order?",
        answer:
          "Contact our customer support team with your order information for assistance obtaining shipment status and available tracking details.",
      },
      {
        question: "What if I receive the wrong or damaged product?",
        answer:
          "Contact our team as soon as possible. Retain the original packaging and take photographs of the product and any visible shipping damage. Do not install the product until the issue has been reviewed.",
      },
      {
        question: "Can I return tires or batteries?",
        answer:
          "Return eligibility depends on the product, its condition and the applicable return policy. Contact our team before returning merchandise or installing a product you may wish to return.",
      },
      {
        question: "Do your products include warranties?",
        answer:
          "Warranty coverage varies by manufacturer, product and condition. Contact our customer support team for assistance understanding the warranty applicable to your purchase.",
      },
    ],
  },
  {
    title: "Installation",
    items: [
      {
        question: "Can GA5 schedule tire installation?",
        answer: "No. Use Find a Tire Installer to search Google Maps for local shops or mobile providers. Call them directly to confirm they accept customer-supplied tires, check prices and book.",
      },
      {
        question: "How do I request battery installation or use my coupon?",
        answer: "On Shop Batteries, enter your vehicle and ZIP code, select battery installation and mark the coupon box if applicable. Standard installation is free with a qualifying GA5 battery purchase. The $25 mobile fee applies and extra travel may cost more. GA5 confirms coverage, fees and timing before your appointment.",
      },
    ],
  },
];

export const faqItems = faqSections.flatMap(
  (section) => section.items
);
