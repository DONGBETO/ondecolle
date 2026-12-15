"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import CustomSelect from "./departement";
import AutoTextarea from "./textarea";
import { siteConfig } from "@/src/config/site";

type FormState = {
  prenoms: string;
  nom: string;
  email: string;
  objet: string;
  message: string;
  pays: string;
  departement: string;
  isInBenin: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMPTY_FORM: FormState = {
  prenoms: "",
  nom: "",
  email: "",
  objet: "",
  message: "",
  pays: "",
  departement: "",
  isInBenin: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSuccess(false);
  };

  const validate = () => {
    const newErrors: FormErrors = {};

    if (!form.prenoms.trim()) newErrors.prenoms = "Prénoms requis";
    if (!form.nom.trim()) newErrors.nom = "Nom requis";
    if (!EMAIL_REGEX.test(form.email.trim())) newErrors.email = "Email invalide";
    if (!form.objet.trim()) newErrors.objet = "Objet requis";
    if (!form.message.trim()) newErrors.message = "Message requis";

    if (form.isInBenin === "oui" && !form.departement) {
      newErrors.departement = "Département requis";
    }

    if (form.isInBenin === "non" && !form.pays) {
      newErrors.pays = "Pays requis";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");
    setSuccess(false);
    if (!validate()) return;

    try {
      setLoading(true);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSuccess(true);
        setForm(EMPTY_FORM);
        setErrors({});
      } else {
        const data = await res.json().catch(() => null);
        setSubmitError(
          data?.error
            ? `L'envoi a échoué : ${data.error}`
            : "L'envoi a échoué. Veuillez réessayer plus tard."
        );
      }
    } catch {
      setSubmitError("Impossible de joindre le serveur. Vérifiez votre connexion.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-3 text-base sm:text-sm outline-none transition focus:ring-2 focus:ring-brand-royal/40 focus:border-brand-royal bg-white placeholder:text-gray-400 text-brand-ink";

  return (
    <section className="bg-white section-y overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-10">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full lg:w-[40%]"
        >
          <h2 className="title-section font-extrabold text-brand-violet mb-8">
            CONTACTEZ-NOUS ICI
          </h2>

          <div className="space-y-6 text-gray-700">
            <div>
              <h3 className="font-semibold text-brand-violet">Adresse</h3>
              <p>{siteConfig.contact.address}</p>
            </div>

            <div>
              <h3 className="font-semibold text-brand-violet">Email</h3>
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:underline">
                {siteConfig.contact.email}
              </a>
            </div>

            <div>
              <h3 className="font-semibold text-brand-violet">Téléphone</h3>
              <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="hover:underline">
                {siteConfig.contact.phone}
              </a>
            </div>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full lg:w-[60%] bg-white rounded-3xl shadow-lift ring-1 ring-brand-violet/10 p-5 sm:p-8"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            {/* Prénoms */}
            <motion.input
              name="prenoms"
              value={form.prenoms}
              onChange={handleChange}
              placeholder="Prénoms"
              className={inputClass}
            />
            {errors.prenoms && (
              <p className="text-red-500 text-sm">{errors.prenoms}</p>
            )}

            {/* Nom */}
            <motion.input
              name="nom"
              value={form.nom}
              onChange={handleChange}
              placeholder="Nom"
              className={inputClass}
            />
            {errors.nom && (
              <p className="text-red-500 text-sm">{errors.nom}</p>
            )}

            {/* Email */}
            <motion.input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              autoComplete="email"
              placeholder="adresse@gmail.com"
              className={inputClass}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}

            {/* BENIN */}
            <select
              name="isInBenin"
              value={form.isInBenin}
              onChange={handleChange}
              className={inputClass}
            >
            <option value="" className="text-gray-700 hover:bg-brand-violet">Êtes-vous au Bénin ?</option>
            <option value="oui" className="text-gray-700 hover:bg-brand-violet">Oui</option>
            <option value="non" className="text-gray-700 hover:bg-brand-violet">Non</option>
            </select>

            {/* CONDITIONAL */}
            {form.isInBenin === "oui" && (
              <>
                <CustomSelect
                  value={form.departement}
                  onChange={(value: string) =>
                    setForm((prev) => ({ ...prev, departement: value }))
                  }
                />
                {errors.departement && (
                  <p className="text-red-500 text-sm">
                    {errors.departement}
                  </p>
                )}
              </>
            )}

            {form.isInBenin === "non" && (
              <>
                <input
                  name="pays"
                  value={form.pays}
                  onChange={handleChange}
                  placeholder="Pays"
                  className={inputClass}
                />
                {errors.pays && (
                  <p className="text-red-500 text-sm">{errors.pays}</p>
                )}
              </>
            )}

            {/* OBJET */}
            <input
              name="objet"
              value={form.objet}
              onChange={handleChange}
              placeholder="Objet"
              className={inputClass}
            />
            {errors.objet && (
              <p className="text-red-500 text-sm">{errors.objet}</p>
            )}

            {/* MESSAGE */}
            <AutoTextarea
              name="message"
              value={form.message}
              onChange={handleChange}
            />
            {errors.message && (
              <p className="text-red-500 text-sm">{errors.message}</p>
            )}

            {/* BUTTON */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="
                w-full
                bg-brand-gold
                text-brand-violet
                py-3
                rounded-full
                font-semibold
                transition
                shadow-md
                hover:shadow-xl
                disabled:opacity-60
                disabled:cursor-not-allowed
              "
            >
              {loading ? "Envoi..." : "ENVOYER"}
            </motion.button>

            {success && (
              <p className="text-green-600 text-sm" role="status">
                Message envoyé avec succès
              </p>
            )}
            {submitError && (
              <p className="text-red-500 text-sm" role="alert">
                {submitError}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}