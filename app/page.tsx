import Link from "next/link";
const pillars = [
  ["Enable", "Business and entrepreneurship skills, and support for income-generating projects."],
  ["Empower", "Economic and social empowerment of youth, women and people with disabilities."],
  ["Educate", "Support for needy school children, dignity kits for girls and life skills training."],
];
const pending = [["Featured projects", "Verified projects will appear here."], ["Community impact", "Figures will be published once verified."], ["Beneficiary stories", "Stories will be shared only with consent."], ["Partners", "Confirmed partners will be listed here."]];
export default function Home() {
  return (
    <>
      <section className="bg-forest px-5 py-16 text-paper">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-5xl font-extrabold leading-tight sm:text-7xl">Enable.<br />Empower.<br />Educate.</h1>
          <p className="mt-6 max-w-xl text-lg">The Big Family On The Move is a community based organisation in Kenya, working with youth, women and people with disabilities.</p>
          <Link href="/membership" className="mt-8 inline-block rounded-md bg-orange px-6 py-3 font-bold text-ink">See membership requirements</Link>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="text-3xl font-bold text-forest">What we work towards</h2>
        {pillars.map(([t, d]) => (
          <div key={t} className="grid gap-2 border-b border-forest/15 py-6 sm:grid-cols-3">
            <h3 className="text-2xl font-extrabold">{t}</h3><p className="sm:col-span-2">{d}</p>
          </div>
        ))}
        <p className="mt-6">We also promote community health and carry out charity work.</p>
      </section>
      <section className="mx-auto grid max-w-5xl gap-8 px-5 pb-16 sm:grid-cols-2">
        {pending.map(([t, d]) => (<div key={t} className="border-l-4 border-orange pl-4"><h2 className="text-xl font-bold">{t}</h2><p>{d}</p></div>))}
      </section>
    </>
  );
}
