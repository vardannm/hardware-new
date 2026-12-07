import contactOptions from "../../../public/api/contact-options.json";
import { ChevronDown } from "lucide-react";

function ContactSelect({ label, name, value, onChange, options, placeholder, required = false }) {
  return (
    <label className="flex min-w-0 flex-col gap-2">
      <span className="font-medium">
        {label} <span className="font-normal text-[#5e5e5e]">({required ? "required" : "optional"})</span>
      </span>
      <span className="relative block min-w-0">
        <select
          name={name} value={value} required={required}
          onChange={(event) => onChange(event.target.value)}
          className="block w-full min-w-0 cursor-pointer appearance-none text-ellipsis rounded-md bg-[#F3F3F3] py-3 pl-3 pr-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31B56A]"
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2" />
      </span>
    </label>
  );
}

export default function ContactQuestions({
  service, setService, productStage, setProductStage, industry, setIndustry,
}) {
  return (
    <fieldset className="flex w-full min-w-0 flex-col gap-4 text-left text-sm text-black">
      <legend className="sr-only">About your project</legend>

      <ContactSelect
        label="What do you need?" name="service" value={service} onChange={setService}
        options={contactOptions.services} placeholder="Select a service"
      />
      <ContactSelect
        label="Where is your product today?" name="productStage" value={productStage} onChange={setProductStage}
        options={contactOptions.productStages} placeholder="Select your product stage" required
      />
      <ContactSelect
        label="Which industry is your product for?" name="industry" value={industry} onChange={setIndustry}
        options={contactOptions.industries} placeholder="Select an industry"
      />
    </fieldset>
  );
}
