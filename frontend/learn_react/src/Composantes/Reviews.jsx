import { useEffect, useState } from "react";
import { apiFetch } from "../api/apiFetch";
import "./Reviews.css";

function Reviews({ productId }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({ count: 0, average: 0, by_rating: {} });
  const [rating, setRating] = useState(5);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const res = await apiFetch(`/products/${productId}/reviews`);
      setReviews(res.data?.reviews || []);
      setStats(res.data?.stats || { count: 0, average: 0, by_rating: {} });
    } catch (err) {
      console.error("Erreur reviews:", err);
      setMessage("Erreur lors du chargement des avis");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!user) {
      setMessage("Vous devez vous connecter pour ajouter un avis.");
      return;
    }

    try {
      await apiFetch(`/products/${productId}/reviews`, {
        method: "POST",
        body: JSON.stringify({
          rating,
          comment: comment.trim(),
        }),
      });

      setMessage("Avis enregistré avec succès ✔");
      setRating(5);
      setHoveredStar(0);
      setComment("");
      fetchReviews();
    } catch (err) {
      console.error("Erreur ajout review:", err);
      setMessage(err.message || "Erreur lors de l'ajout de l'avis");
    }
  };

  return (
    <div className="reviews-section">
      <h2>Avis des clients</h2>

      <div className="reviews-stats">
        <p>
          <strong>Note moyenne :</strong> {stats.average}/5
        </p>
        <p>
          <strong>Nombre d'avis :</strong> {stats.count}
        </p>
      </div>

      <form className="review-form" onSubmit={handleSubmit}>
        <label>Note</label>

        <div className="stars-input">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className={`star-btn ${
                (hoveredStar || rating) >= star ? "active" : ""
              }`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredStar(star)}
              onMouseLeave={() => setHoveredStar(0)}
              aria-label={`Noter ${star} sur 5`}
            >
              ★
            </button>
          ))}
        </div>

        <label>Commentaire</label>
        <textarea
          placeholder="Donnez votre avis sur ce produit..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button type="submit" className="review-submit-btn">
          Ajouter / modifier mon avis
        </button>
      </form>

      {message && <p className="review-message">{message}</p>}

      {loading ? (
        <p>Chargement...</p>
      ) : reviews.length === 0 ? (
        <p>Aucun avis pour le moment.</p>
      ) : (
        <div className="reviews-list">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-top">
                <strong>{review.user?.name || "Utilisateur"}</strong>
                <span>{review.rating}/5</span>
              </div>

              <div className="review-stars-display">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>

              <p>{review.comment || "Aucun commentaire"}</p>

              <small>
                {review.created_at
                  ? new Date(review.created_at).toLocaleDateString()
                  : ""}
              </small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Reviews;