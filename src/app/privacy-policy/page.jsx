import policy from "@/data/privacyPolicy.json";

export const metadata = {
  title: "Privacy Policy | Hardware Design House",
  description:
    "How Hardware Design House collects, uses and shares personal information, and how to contact us about your privacy rights.",
  alternates: { canonical: "https://www.hardwarehouses.com/privacy-policy/" },
  openGraph: {
    title: "Privacy Policy | Hardware Design House",
    description: "Personal information, cookies, advertising choices and privacy rights at Hardware Design House.",
    url: "https://www.hardwarehouses.com/privacy-policy/",
    type: "website",
  },
};

function PolicyParagraph({ text }) {
  const parts = text.split(/(info@hardwarehouses\.com|https?:\/\/[^\s,]+|(?:adssettings\.google\.com|tools\.google\.com\/dlpage\/gaoptout|optout\.aboutads\.info|optout\.networkadvertising\.org))/g);

  return (
    <p className="text-base leading-7 text-[#333333] [overflow-wrap:anywhere]">
      {parts.map((part, index) => {
        if (part === "info@hardwarehouses.com") {
          return <a key={index} href={`mailto:${part}`} className="underline underline-offset-4 hover:text-primary">{part}</a>;
        }
        if (/^(https?:\/\/|adssettings\.|tools\.google\.|optout\.)/.test(part)) {
          return <a key={index} href={part.startsWith("http") ? part : `https://${part}`} className="underline underline-offset-4 hover:text-primary">{part}</a>;
        }
        const label = part.match(/^(Description|Purpose|Legal Basis|Retention Period|Storage Time):/);
        return label
          ? <span key={index}><strong>{label[0]}</strong>{part.slice(label[0].length)}</span>
          : part;
      })}
    </p>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto w-[min(90%,900px)] py-14 text-left max-sm:w-[92%] max-sm:py-8">
      <h1 className="mb-8 text-4xl font-bold leading-tight text-black max-sm:text-3xl">{policy.title}</h1>

      <div className="space-y-4">
        {policy.sections[0].blocks.map((block, index) => <PolicyParagraph key={index} text={block.text} />)}
      </div>

      <nav aria-label="Privacy policy contents" className="my-10 border-y border-[#DFDFDF] py-6">
        <h2 className="mb-4 text-lg font-bold">Contents</h2>
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {policy.sections.slice(1).map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-sm underline underline-offset-4 hover:text-primary">{section.title}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-12">
        {policy.sections.slice(1).map((section) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28">
            <h2 id={`${section.id}-title`} className="mb-5 text-2xl font-bold leading-snug text-black max-sm:text-xl">{section.title}</h2>
            <div className="space-y-4">
              {section.blocks.map((block, index) => block.type === "heading"
                ? <h3 key={index} className="pt-3 text-lg font-semibold leading-7 text-black">{block.text.replace(/:$/, "")}</h3>
                : <PolicyParagraph key={index} text={block.text} />)}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
