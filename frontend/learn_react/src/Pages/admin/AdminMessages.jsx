import { useEffect, useState } from "react";
import { apiFetch } from "../../api/apiFetch";
import "./AdminMessages.css";

export default function AdminMessages() {
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [messages, setMessages] = useState([]);

  const loadMessages = async () => {
    setLoading(true);
    setErr("");

    try {
      const res = await apiFetch("/admin/contact-messages");
      const payload = res?.data ?? res;
      const list = payload?.data ?? payload;
      setMessages(Array.isArray(list) ? list : []);
    } catch (e) {
      setErr(e.message || "Erreur lors du chargement des messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  if (loading) return <p className="admin-messages-state">Chargement...</p>;
  if (err) return <p className="admin-messages-state">{err}</p>;

  return (
    <div className="admin-messages-page">
      <div className="admin-messages-header">
        <h1>Messages de contact</h1>
        <p>Liste des messages envoyés par les utilisateurs</p>
      </div>

      {messages.length === 0 ? (
        <p className="admin-messages-state">Aucun message trouvé.</p>
      ) : (
        <div className="admin-messages-list">
          {messages.map((msg) => (
            <div className="admin-message-card" key={msg.id}>
              <div className="admin-message-left">
                <div className="admin-message-title-row">
                  <h2>Message #{msg.id}</h2>
                  <span className="admin-message-subject-tag">
                    {msg.subject}
                  </span>
                </div>

                <p className="admin-message-meta">
                  <strong>Nom :</strong> {msg.name}
                </p>

                <p className="admin-message-meta">
                  <strong>Email :</strong> {msg.email}
                </p>

                <div className="admin-message-block">
                  <span className="admin-message-block-label">Message</span>
                  <div className="admin-message-content">
                    {msg.message}
                  </div>
                </div>
              </div>

              <div className="admin-message-right">
                <div className="admin-message-date">
                  {msg.created_at
                    ? new Date(msg.created_at).toLocaleString("fr-FR")
                    : "—"}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}