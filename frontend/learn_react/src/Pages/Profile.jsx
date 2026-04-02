import { useState } from "react";
import { apiFetch } from "../api/apiFetch";
import "./Profile.css";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [name, setName] = useState(user?.name || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [message, setMessage] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const bodyData = { name };

      // غير إلا بغا يبدل password
      if (password.trim() !== "") {
        bodyData.current_password = currentPassword;
        bodyData.password = password;
        bodyData.password_confirmation = passwordConfirmation;
      }

      const res = await apiFetch("/user/settings", {
        method: "PUT",
        body: JSON.stringify(bodyData),
      });

      localStorage.setItem("user", JSON.stringify(res.user));
      setName(res.user?.name || name);
      setCurrentPassword("");
      setPassword("");
      setPasswordConfirmation("");
      setMessage("Informations mises à jour ✔");
    } catch (err) {
      console.error(err);
      setMessage(err.message || "Erreur lors de la mise à jour");
    }
  };

  return (
    <div className="profile-page">
      <h1>Mon Profil</h1>

      <form className="profile-form" onSubmit={handleUpdate}>
        <label>Nom</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          value={user?.email || ""}
          disabled
        />

        <label>Mot de passe actuel</label>
        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />

        <label>Nouveau mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label>Confirmer le nouveau mot de passe</label>
        <input
          type="password"
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
        />

        <button type="submit">Mettre à jour</button>
      </form>

      {message && <p className="profile-message">{message}</p>}
    </div>
  );
}

export default Profile;