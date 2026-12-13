export const site = {
  name: "Technoclasm",
  strapline: "Boutique digital transformation consultancy",
  description:
    "Technoclasm is a boutique digital transformation consultancy in Exeter, working mainly with the UK public sector. Expert architecture, service design and technical leadership for services where getting it wrong matters.",
  url: "https://technoclasm.com",
  email: "we.are@technoclasm.com",
  address: {
    street: "The Gallery, Kings Wharf, The Quay",
    locality: "Exeter",
    postcode: "EX2 4AN",
  },
  twitter: "@technoclasm_uk",
} as const

export const nav = [
  { href: "/digital-transformation", label: "Digital transformation" },
  { href: "/service-design", label: "Service design" },
] as const
