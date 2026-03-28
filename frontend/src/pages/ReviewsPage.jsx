import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

const emptyForm = {
  company: "",
  sector: "Technology",
  type: "Paid",
  stipend: 0,
  duration: "",
  rating: 5,
  title: "",
  body: "",
  pros: [],
  cons: [],
  wouldRecommend: true,
};

function ReviewCard({ review, user, refreshReviews }) {
  const [comments, setComments] = useState([]);
  const [commentOpen, setCommentOpen] = useState(false);
  const [commentText, setCommentText] = useState("");

  const loadComments = async () => {
    try {
      const { data } = await api.get(`/comments?reviewId=${review._id}`);
      setComments(data.comments || []);
    } catch {
      setComments([]);
    }
  };

  const toggleComments = async () => {
    if (!commentOpen) {
      await loadComments();
    }
    setCommentOpen((value) => !value);
  };

  const likeReview = async () => {
    if (!user) {
      toast.error("Login first");
      return;
    }
    await api.put(`/reviews/${review._id}/like`);
    refreshReviews();
  };

  const submitComment = async (event) => {
    event.preventDefault();
    if (!user) {
      toast.error("Login first");
      return;
    }
    if (!commentText.trim()) {
      return;
    }
    try {
      await api.post("/comments", {
        body: commentText,
        reviewId: review._id,
      });
      setCommentText("");
      loadComments();
      toast.success("Comment saved");
    } catch {
      toast.error("Could not save comment");
    }
  };

  return (
    <article className="review-card">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}>
        <div>
          <p className="eyebrow">{review.sector} · {review.type}</p>
          <h3>{review.title}</h3>
          <div className="subtle" style={{ marginTop: 8 }}>
            {review.company} · {review.userName} · {review.rating}/5
          </div>
        </div>
        <div className="chip-row">
          <button className="ghost-button" onClick={likeReview}>
            Appreciate {review.likes?.length || 0}
          </button>
          <button className="ghost-button" onClick={toggleComments}>
            {commentOpen ? "Hide comments" : "Open comments"}
          </button>
        </div>
      </div>
      <p className="lead" style={{ fontSize: "1rem", marginTop: 14 }}>
        {review.body}
      </p>
      {commentOpen ? (
        <div className="comment-box">
          <strong>Conversation</strong>
          <div className="list-stack" style={{ marginTop: 12 }}>
            {comments.length === 0 ? (
              <div className="subtle">No comments yet.</div>
            ) : (
              comments.map((comment) => (
                <div key={comment._id} className="application-card" style={{ padding: 14 }}>
                  <strong>{comment.userName}</strong>
                  <div className="subtle" style={{ marginTop: 4 }}>{comment.body}</div>
                </div>
              ))
            )}
          </div>
          <form onSubmit={submitComment}>
            <div className="comment-input-row">
              <input
                value={commentText}
                onChange={(event) => setCommentText(event.target.value)}
                placeholder="Add a thoughtful comment"
              />
              <button className="primary-button">Post</button>
            </div>
          </form>
        </div>
      ) : null}
    </article>
  );
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const search = new URLSearchParams(location.search);
    const company = search.get("company");
    const program = search.get("program");
    if (company || program) {
      setShowForm(true);
      setForm((current) => ({
        ...current,
        company: company || current.company,
        title: program ? `Thoughts on ${program}` : current.title,
      }));
    }
  }, [location.search]);

  const loadReviews = async () => {
    try {
      const { data } = await api.get("/reviews");
      setReviews(data.reviews || []);
    } catch {
      setReviews([]);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const submitReview = async (event) => {
    event.preventDefault();
    try {
      await api.post("/reviews", form);
      setForm(emptyForm);
      setShowForm(false);
      loadReviews();
      toast.success("Review saved to project file");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not submit review");
    }
  };

  return (
    <PageWrapper>
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Community journal"
            title="A cleaner, more human review space"
            copy="Write an experience, leave a reaction, and keep a living comment thread. Everything is stored locally in this project folder."
          />
          <div className="cta-row" style={{ marginBottom: 20 }}>
            <button className="primary-button" onClick={() => setShowForm((value) => !value)}>
              {showForm ? "Close form" : "Write a review"}
            </button>
            <div className="chip">Stored in `backend/data/store.json`</div>
          </div>

          {showForm ? (
            <form className="panel form-grid" onSubmit={submitReview} style={{ marginBottom: 24 }}>
              <div className="field">
                <label>Company</label>
                <input
                  value={form.company}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, company: event.target.value }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label>Sector</label>
                <input
                  value={form.sector}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, sector: event.target.value }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label>Type</label>
                <select
                  value={form.type}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, type: event.target.value }))
                  }
                >
                  <option value="Paid">Paid</option>
                  <option value="Unpaid">Unpaid</option>
                </select>
              </div>
              <div className="field">
                <label>Rating</label>
                <select
                  value={form.rating}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      rating: Number(event.target.value),
                    }))
                  }
                >
                  {[5, 4, 3, 2, 1].map((value) => (
                    <option key={value} value={value}>{value}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Title</label>
                <input
                  value={form.title}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, title: event.target.value }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label>Duration</label>
                <input
                  value={form.duration}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, duration: event.target.value }))
                  }
                />
              </div>
              <div className="field">
                <label>Review</label>
                <textarea
                  rows={4}
                  value={form.body}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, body: event.target.value }))
                  }
                  required
                />
              </div>
              <button className="primary-button">Publish review</button>
            </form>
          ) : null}

          <div className="list-stack">
            {reviews.length === 0 ? (
              <div className="review-card">No reviews yet.</div>
            ) : (
              reviews.map((review) => (
                <ReviewCard
                  key={review._id}
                  review={review}
                  user={user}
                  refreshReviews={loadReviews}
                />
              ))
            )}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
