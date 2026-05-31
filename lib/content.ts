import {
  BarChart3,
  CreditCard,
  Megaphone,
  Package,
  ShoppingCart,
  Users,
  type LucideIcon,
} from "lucide-react";

export const navLinks = [
  { label: "Solutions", href: "#features" },
  { label: "Why BILLZ", href: "#stats" },
  { label: "Stores", href: "#stores" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Get Started", href: "#onboarding" },
];

export type Feature = {
  title: string;
  description: string;
  stat?: string;
  icon: LucideIcon;
};

export const features: Feature[] = [
  {
    title: "Inventory Management",
    description:
      "Always know how much stock you have and its total value. Reduce theft and staff fraud. Our clients save up to 40% of their time on inventory tasks.",
    stat: "Up to 40% time saved",
    icon: Package,
  },
  {
    title: "Customer Management",
    description:
      "Track customer preferences, set up loyalty programs and cashback. Personalize marketing and increase sales by an average of 30%.",
    stat: "+30% average sales",
    icon: Users,
  },
  {
    title: "Sales & POS",
    description:
      "Cashiers can easily find products, process returns and exchanges, and close shifts. Sales reports arrive automatically via Telegram bot.",
    icon: ShoppingCart,
  },
  {
    title: "Reports & Analytics",
    description:
      "Reports on products, stores, sellers, and finances help you make the right decisions. Buy, sell, and clear stock 30% more efficiently.",
    stat: "30% more efficient",
    icon: BarChart3,
  },
  {
    title: "Marketing Tools",
    description:
      "Gift certificates, customer segmentation, personalized offers, and named SMS campaigns — attract new customers and grow repeat purchases.",
    icon: Megaphone,
  },
  {
    title: "Financial Management",
    description:
      "Track cash expenses, cash flow, and profit & loss. See which stores are profitable and where to cut costs to stay in the black.",
    icon: CreditCard,
  },
];

export const stats = [
  { value: 40, suffix: "%", label: "Time saved on inventory" },
  { value: 30, suffix: "%", label: "Average sales increase" },
  { value: 6000, suffix: "+", label: "Stores using BILLZ" },
  { value: 20, suffix: "+", label: "Store chains onboarded" },
];

export const storeTypes = [
  "Clothing Boutiques",
  "Fashion Chains",
  "Shoe Stores",
  "Accessories",
  "Sportswear",
  "Kids Fashion",
  "Luxury Retail",
  "Multi-brand Stores",
];

export const trustedBrands = [
  "Calvin Klein",
  "Pink Island",
  "Button",
  "Yves Rocher",
  "Lee & Wrangler",
  "Pudra",
  "Vicco",
  "Pret-a-Porter",
  "FCN Group",
  "Fashion Retail",
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "With BILLZ our customer base grew by 20%. Warehouse logistics and product import time dropped significantly. Every automation factor increased turnover by 15%.",
    name: "Yana Chekubash",
    role: "Owner, Pink Island",
  },
  {
    quote:
      "Our trading company FCN Group with 20+ clothing stores grows thanks to sales analytics, efficient stock management, and many other BILLZ solutions.",
    name: "Amir Ghouri",
    role: "Brand Manager, Calvin Klein",
  },
  {
    quote:
      "BILLZ excels at advanced customer management, accurate inventory, and data audit. It helps us make timely decisions and save hours in the store.",
    name: "Rustam Esanov",
    role: "Owner, Button",
  },
  {
    quote:
      "I value BILLZ support — they always solve any issue. Work became much easier. The Telegram bot helped us launch online sales and grow brand awareness.",
    name: "Olesya Khoryakova",
    role: "Manager, Yves Rocher",
  },
  {
    quote:
      "Thanks to BILLZ automation we get reports much faster, predict demand for future models, and plan deliveries on time. Inventory issues and theft dropped.",
    name: "Yulia Pak",
    role: "Owner, Lee & Wrangler",
  },
  {
    quote:
      "With BILLZ we serve customers better, simplified warehouse work, and can see sales from anywhere. Store automation helped us scale faster.",
    name: "Galina Tkhai",
    role: "Owner, Pudra",
  },
  {
    quote:
      "Since switching to BILLZ we improved turnover, organized financial expenses, and reduced dead stock — increasing sales by 20%.",
    name: "Jakhongir Narzullaev",
    role: "Owner, Vicco",
  },
  {
    quote:
      "BILLZ fully automated our product and customer workflows, helping us grow to three stores and increase sales by 40%.",
    name: "Amaliya Mosessova",
    role: "Owner, Pret-a-Porter",
  },
];

export const onboardingCards = [
  {
    title: "Still tracking on paper?",
    description:
      "We'll count your stock, enter it into the system, automate store processes, and train your staff.",
    cta: "Contact a manager",
  },
  {
    title: "Using another system?",
    description:
      "We'll help you migrate without business disruption. Our team handles data migration and gets your accounting in order.",
    cta: "Contact a manager",
  },
];

export const footerLinks = {
  Solutions: ["Inventory", "Customers", "POS", "Analytics", "Marketing", "Finance"],
  Company: ["About", "Careers", "Partners", "Press"],
  Resources: ["Blog", "Help Center", "FAQ", "Pricing"],
};

export const contactPhone = "+998 78 113 60 14";
