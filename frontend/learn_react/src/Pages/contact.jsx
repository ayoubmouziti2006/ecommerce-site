import "./contact.css";
import { useState } from "react";
import Navbar from "../Composantes/Navbar";
import Footer from "../Composantes/Footer";
import { apiFetch } from "../api/apiFetch";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setErrorMsg("Veuillez remplir tous les champs.");
      return;
    }

    try {
      setLoading(true);

      const data = await apiFetch("/contact", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      setSuccessMsg(data.message || "Message envoyé avec succès.");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setErrorMsg(error.message || "Erreur lors de l’envoi du message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="contact-page">
        <div className="contact-container">
          <div className="contact-info">
            <h1>Contactez-nous</h1>
            <p>
              Une question ? Un problème ?
              Notre équipe SnowGames est là pour vous aider.
            </p>

            <ul>
              <li>📍 Paris, France</li>
              <li>📞 01 23 45 67 89</li>
              <li>✉️ contact@snowgames.com</li>
            </ul>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Nom complet"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Adresse email"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="subject"
              placeholder="Sujet"
              value={formData.subject}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Votre message"
              value={formData.message}
              onChange={handleChange}
            ></textarea>

            {successMsg && <p className="contact-success">{successMsg}</p>}
            {errorMsg && <p className="contact-error">{errorMsg}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Envoi en cours..." : "Envoyer le message"}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Contact;