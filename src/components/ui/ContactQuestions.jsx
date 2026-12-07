import contactOptions from "../../../public/api/contact-options.json";

export default function ContactQuestions({
  service, setService, productStage, setProductStage, industry, setIndustry,
}) {
  return (
    <fieldset className="flex w-full min-w-0 flex-col gap-4 text-left text-sm text-black">
      <legend className="sr-only">About your project</legend>

      <label className="flex flex-col gap-2">
        <span className="font-medium">What do you need? <span className="font-normal text-[#5e5e5e]">(optional)</span></span>
        <select
          name="service" value={service} onChange={(event) => setService(event.target.value)}
          className="w-full min-w-0 rounded-md bg-[#F3F3F3] px-3 py-3"
        >
          <option value="">Select a service</option>
          {contactOptions.services.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>

      <fieldset className="min-w-0">
        <legend className="mb-2 font-medium">Where is your product today? <span className="font-normal text-[#5e5e5e]">(required)</span></legend>
        <div className="flex flex-col gap-2">
          {contactOptions.productStages.map((option) => (
            <label key={option.value} className="flex cursor-pointer items-start gap-3 rounded-md bg-[#F3F3F3] p-3 leading-5">
              <input
                type="radio" name="productStage" value={option.value} required
                checked={productStage === option.value}
                onChange={(event) => setProductStage(event.target.value)}
                className="mt-1 h-4 w-4 shrink-0 accent-[#31B56A]"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2">
        <span className="font-medium">Which industry is your product for? <span className="font-normal text-[#5e5e5e]">(optional)</span></span>
        <select
          name="industry" value={industry} onChange={(event) => setIndustry(event.target.value)}
          className="w-full min-w-0 rounded-md bg-[#F3F3F3] px-3 py-3"
        >
          <option value="">Select an industry</option>
          {contactOptions.industries.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>
    </fieldset>
  );
}
