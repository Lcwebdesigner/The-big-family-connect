export const name = "The Big Family On The Move CBO";
export const pages: Record<string, { title: string; body: string[] }> = {
  about: { title: "About us", body: ["We are a community based organisation in Kenya.", "Our history will be added once leadership approves it."] },
  "mission-vision": { title: "Mission and vision", body: ["The mission and vision statements are awaiting leadership approval."] },
  programmes: { title: "Our programmes", body: ["Our work follows the objectives in our constitution: economic and social empowerment, education support, health promotion and charity."] },
  projects: { title: "Our projects", body: ["Verified project information will be published here."] },
  impact: { title: "Our impact", body: ["We will publish figures only after they have been verified."] },
  leadership: { title: "Our leadership", body: ["A committee of five: Chairperson, Vice-Chairperson, Secretary, Organizing Secretary and Treasurer.", "Names will be added with each officer's consent."] },
  news: { title: "News and stories", body: ["News and stories from our community."] },
  events: { title: "Events", body: ["Meetings and activities of our organisation."] },
  membership: { title: "Membership", body: ["Membership is open to Kenyan citizens aged 18 and above.", "The one-time registration fee is KSh 100 and is non-refundable.", "Other contributions are being confirmed by leadership.", "Register through the menu."] },
  privacy: { title: "Privacy notice", body: [
    "When you register we collect your name, email, phone number, National ID number, date of birth, where you live, and your next of kin's name and phone number.",
    "We use these details to check that you qualify, to manage your membership and fee, and to reach your next of kin when needed. Without them we cannot register you.",
    "Your details are visible to you and to authorised officials. They are stored using Supabase, an online database service that may hold data outside Kenya.",
    "Please tell your next of kin that you have given us their name and phone number.",
    "Under the Data Protection Act, 2019 you may ask to be told how your data is used, to see it, to correct it, to delete it, or object to its use.",
    "Official contact details for these requests will be added here.",
  ] },
  contact: { title: "Contact us", body: ["Official contact details will be added here."] },
};

export type Block = { title: string; body: string[] };
export const home: Record<string, Block> = {
  home: { title: "Enable. Empower. Educate.", body: ["The Big Family On The Move is a community based organisation in Kenya, working with youth, women and people with disabilities."] },
  "home-enable": { title: "Enable", body: ["Business and entrepreneurship skills, and support for income-generating projects."] },
  "home-empower": { title: "Empower", body: ["Economic and social empowerment of youth, women and people with disabilities."] },
  "home-educate": { title: "Educate", body: ["Support for needy school children, dignity kits for girls and life skills training."] },
  "home-note": { title: "What we work towards", body: ["We also promote community health and carry out charity work."] },
  "home-projects": { title: "Featured projects", body: ["Verified projects will appear here."] },
  "home-impact": { title: "Community impact", body: ["Figures will be published once verified."] },
  "home-stories": { title: "Beneficiary stories", body: ["Stories will be shared only with consent."] },
  "pay-fee": { title: "How to pay your registration fee", body: ["Payment instructions have not been published yet. Please wait for them before sending any money."] },
  "home-partners": { title: "Partners", body: ["Confirmed partners will be listed here."] },
};
export const defaults: Record<string, Block> = { ...home, ...pages };

export const siteUrl = process.env.SITE_URL || "https://lcwebdesigner.github.io/The-big-family-connect";
export type Post = { id: number; kind: string; title: string; body: string; media_url: string | null; created_at: string };
export type EventItem = { id: number; title: string; location: string; body: string; starts_at: string; media_url: string | null };
