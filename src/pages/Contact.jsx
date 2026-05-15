import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { text } from "../data/text";
import { company } from "../data/company";

export default function Contact() {
  const { lang } = useLanguage();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMsg = encodeURIComponent(
      `Name: ${form.name}
Phone: ${form.phone}
Message: ${form.message}`
    );

    window.open(
      `https://wa.me/${company.whatsapp}?text=${whatsappMsg}`,
      "_blank"
    );
  };

  const emailLink = `mailto:${company.email}?subject=New Inquiry from Website&body=
Name: ${form.name}%0D%0APhone: ${form.phone}%0D%0AMessage: ${form.message}`;

  return (
    <div className="max-w-3xl mx-auto py-14 sm:py-20 px-4 sm:px-6">

      <h2 className="text-3xl font-bold mb-8">
        {text[lang].contactTitle}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder={lang === "en" ? "Name" : "പേര്"}
        />

        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder={lang === "en" ? "Phone" : "ഫോൺ"}
        />

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder={lang === "en" ? "Message" : "സന്ദേശം"}
        />

        <div className="flex flex-col sm:flex-row gap-3">

          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-400 px-6 py-3 rounded font-semibold transition"
          >
            {text[lang].contactBtn}
          </button>

          <a
            href={emailLink}
            className="border px-6 py-3 rounded text-center"
          >
            Email
          </a>

        </div>

      </form>

    </div>
  );
}