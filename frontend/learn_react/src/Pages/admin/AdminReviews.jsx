import { useEffect, useState } from "react";
import { apiFetch } from "../../api/apiFetch";
import "./AdminReviews.css";

export default function AdminReviews() {
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [reviews, setReviews] = useState([]);

  const loadReviews = async () => {
    setLoading(true);
    setErr("");

    try {
      const res = await apiFetch("/admin/reviews");
      const payload = res?.data ?? res;
      const list = payload?.data ?? payload;
      setReviews(Array.isArray(list) ? list : []);
    } catch (e) {
      setErr(e.message || "Erreur lors du chargement des avis");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const average =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) /
          reviews.length
        ).toFixed(1)
      : 0;

  if (loading) return <p className="admin-reviews-state">Chargement...</p>;
  if (err) return <p className="admin-reviews-state">{err}</p>;

  return (
    <div className="admin-reviews-page">
      <div className="admin-reviews-header">
        <h1>Avis clients</h1>
        <p>Gestion et consultation des avis publiés par les utilisateurs</p>
      </div>

      <div className="admin-reviews-topbar">
        <div className="admin-reviews-stat">
          <span className="admin-reviews-stat-label">Total avis</span>
          <strong className="admin-reviews-stat-value">{reviews.length}</strong>
        </div>

        <div className="admin-reviews-stat">
          <span className="admin-reviews-stat-label">Note moyenne</span>
          <strong className="admin-reviews-stat-value">{average}/5</strong>
        </div>
      </div>

      {reviews.length === 0 ? (
        <p className="admin-reviews-state">Aucun avis trouvé.</p>
      ) : (
        <div className="admin-reviews-list">
          {reviews.map((review) => (
            <div className="admin-review-card" key={review.id}>
              <div className="admin-review-left">
                <div className="admin-review-title-row">
                  <h2>Avis #{review.id}</h2>
                  <span className="admin-review-product-tag">
                    {review.product?.name || "Produit"}
                  </span>
                </div>

                <p className="admin-review-meta">
                  <strong>Utilisateur :</strong>{" "}
                  {review.user?.name || "—"}
                  {review.user?.email ? ` (${review.user.email})` : ""}
                </p>

                <div className="admin-review-block">
                  <span className="admin-review-block-label">Commentaire</span>
                  <div className="admin-review-comment">
                    {review.comment || "Aucun commentaire"}
                  </div>
                </div>
              </div>

              <div className="admin-review-right">
                <span className="admin-review-badge">{review.rating}/5</span>

                <div className="admin-review-stars">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </div>

                <div className="admin-review-date">
                  {review.created_at
                    ? new Date(review.created_at).toLocaleString("fr-FR")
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