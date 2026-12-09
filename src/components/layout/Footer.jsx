"use client";
import Image from "next/image";
import Link from "next/link";
import Hardware from "@/public/navbarIcon.png";
import { useSelectedLayoutSegment } from "next/navigation";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { useContactForm } from "@/lib/useContactForm";
import ContactQuestions from "@/components/ui/ContactQuestions";
export default function Footer() {
  const segment = useSelectedLayoutSegment();
  const isContactPage = segment === "contact-us" || segment === "thank-you";
  const {
    name, setName, email, setEmail, message, setMessage,
    service, setService, productStage, setProductStage, industry, setIndustry,
    website, setWebsite, sending, feedback, handleSend,
  } = useContactForm("Footer form");

  return (
    <footer className="w-full text-center bg-white text-gray-400 text-sm flex flex-col">
      <form onSubmit={handleSend} className="w-[min(90%,1040px)] max-sm:w-[94%] mx-auto rounded-2xl bg-[#DFDFDF] px-6 py-[32px] max-sm:px-4 mb-4">
        <div className="flex items-center justify-between gap-4 text-black">
          <Image src={Hardware} alt="Hardware Icon" className="w-[170px] max-sm:w-[140px] max-[350px]:w-[110px]" />
          {!isContactPage && (
            <h2 className="w-[min(560px,65%)] max-w-full text-left text-[24px] font-bold max-sm:w-auto">Contact Us</h2>
          )}
        </div>
        <div className="flex text-black justify-between max-sm:flex-col-reverse">
          <div className="flex flex-col items-start ">
            <div
              className={`flex ${
                isContactPage ? "flex-row " : "flex-col  max-sm:gap-18"
              } max-sm:flex-row max-sm:flex-wrap pt-[15px] gap-4 `}
            >
              <div
                className={`flex ${
                  isContactPage ? "flex-row" : "flex-col"
                } gap-4 align-start items-start`}
              >
                <Link className="font-medium" href="/">
                  Home
                </Link>
                <Link className="font-medium" href="/projects">
                  Projects
                </Link>
                <Link className="font-medium" href="/services">
                  Services
                </Link>
              </div>
              <div
                className={`flex ${
                  isContactPage ? "flex-row" : "flex-col"
                } gap-4 align-start items-start`}
              >
                <Link className="font-medium" href="/industries">
                  Industries
                </Link>
                <Link className="font-medium" href="/blog">
                  Blog
                </Link>
                <Link className="font-medium" href="/faq">
                  FAQ
                </Link>
              </div>
              <div
                className={`flex ${
                  isContactPage ? "flex-row" : "flex-col"
                } gap-4 align-start items-start max-[350px]:hidden`}
              >
                <Link className="font-medium" href="/about-us">
                  About
                </Link>
                {!isContactPage && (
                  <Link className="font-medium" href="/contact-us">
                    Contact
                  </Link>
                )}
              </div>
            </div>
          </div>
          {!isContactPage && (
            <div className="flex w-[min(560px,65%)] min-w-0 max-w-full flex-col max-sm:w-full">
              <div className="flex flex-col items-start">
                <div className="flex w-full flex-col align-start items-start gap-3 pt-[15px]">
                  <input
                    className="w-full h-12 rounded-md bg-[#F3F3F3] pl-2
             placeholder:font-medium placeholder:text-[#5e5e5e] placeholder:font-inter
             focus:placeholder-transparent"
                    name="name" required maxLength={150} autoComplete="name" aria-label="Name Surname" placeholder="Name Surname"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />

                  <input
                    className="w-full h-12 rounded-md bg-[#F3F3F3] pl-2
             placeholder:font-medium placeholder:text-[#5e5e5e] placeholder:font-inter
             focus:placeholder-transparent"
                    name="email" type="email" required maxLength={254} autoComplete="email" aria-label="Email Address" placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <ContactQuestions {...{ service, setService, productStage, setProductStage, industry, setIndustry }} />

                  <textarea
                    className="w-full rounded-md bg-[#F3F3F3] pl-2 pt-2 resize-none
             placeholder:font-medium placeholder:text-[#5e5e5e] placeholder:font-inter
             focus:placeholder-transparent"
                    rows="6"
                    name="message" required maxLength={10000} aria-label="Message" placeholder="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />

                  <input name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  {feedback && <p role={feedback.success ? "status" : "alert"} className={feedback.success ? "text-green-700 w-full" : "text-red-700 w-full"}>{feedback.text}</p>}
                  {!isContactPage && (
                    <button
                      className="bg-[#31B56A] rounded-md px-4 py-3 text-white sm:hidden self-end mt-4 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                      type="submit" disabled={sending}
                    >
                      {sending ? "Sending…" : "Send message"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex justify-between my-10 max-sm:mx-auto">
          <div className="flex gap-9 pl-2 max-sm:pl-0 max-sm:mx-auto">
            <a
              href="https://www.facebook.com/hardwaredesignhouse/."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hardware Design House on Facebook"
            >
              <FaFacebookF color="black" size={20} />
            </a>
            <a
              href="https://www.linkedin.com/company/hardware-design-house-hdh/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hardware Design House on LinkedIn"
            >
              <FaLinkedin color="black" size={20} />
            </a>
          </div>
          {!isContactPage && (
            <button
              className="bg-[#31B56A] rounded-md px-4 py-3 text-white max-sm:hidden cursor-pointer disabled:opacity-60 disabled:cursor-wait"
              type="submit" disabled={sending}
            >
              {sending ? "Sending…" : "Send message"}
            </button>
          )}
        </div>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-t-1 border-t-[#cecece] pt-3 max-sm:border-t-2 max-sm:flex-col max-sm:items-center max-sm:pt-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[#52525B] max-sm:justify-center">
            <p>© Copyright {new Date().getFullYear()} All rights reserved.</p>
            {segment !== "privacy-policy" && (
              <Link
                href="/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap underline underline-offset-2 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31B56A]"
              >
                Privacy Policy
              </Link>
            )}
          </div>
          <p className="text-black text-right max-sm:text-center">
            +37455342262 <br /> info@hardwarehouses.com
          </p>
        </div>
      </form>
    </footer>
  );
}
