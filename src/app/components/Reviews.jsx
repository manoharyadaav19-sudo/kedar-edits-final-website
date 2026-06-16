"use client";

import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

function StarRating({ value, onChange, readonly = false, size = "md" }) {
  const sizeClass = size === "sm" ? "text-lg" : "text-2xl";

  return (
    <div
      className={`flex gap-0.5 ${sizeClass}`}
      role={readonly ? "img" : "group"}
      aria-label={`Rating: ${value} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(star)}
          className={`transition-transform duration-200 ${
            readonly ? "cursor-default" : "cursor-pointer hover:scale-110"
          } ${star <= value ? "text-amber-400" : "text-border"}`}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function formatDate(timestamp) {
  if (!timestamp) return "Recently";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getFirestoreErrorMessage(error) {
  const code = error?.code || "";
  if (code === "permission-denied") {
    return "Reviews are temporarily unavailable. Please check back soon.";
  }
  return error?.message || "Something went wrong. Please try again.";
}

export default function Reviews({ onOpenAuth }) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const displayName =
    user?.displayName || user?.email?.split("@")[0] || "Client";

  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setReviews(data);
        setLoadError("");
        setLoading(false);
      },
      (err) => {
        setLoadError(getFirestoreErrorMessage(err));
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    setError("");
    setSuccess("");

    if (!text.trim()) {
      setError("Please write your review before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, "reviews"), {
        name: displayName,
        userId: user.uid,
        rating: Number(rating),
        text: text.trim(),
        createdAt: serverTimestamp(),
      });
      setText("");
      setRating(5);
      setSuccess("Thank you! Your review has been submitted.");
    } catch (err) {
      setError(getFirestoreErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length
        ).toFixed(1)
      : null;

  return (
    <section id="reviews" className="section-padding scroll-mt-28 bg-surface/40">
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow">Testimonials</p>
          <h2 className="section-heading mt-4">Client Reviews</h2>
          <p className="section-subheading mx-auto">
            Real feedback from clients who trusted Kedar Edits with their
            content.
          </p>

          <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-border bg-card px-6 py-4 shadow-[var(--shadow-md)]">
            <span className="text-4xl font-extrabold text-brand">
              {averageRating ?? "—"}
            </span>
            <div className="text-left">
              <StarRating
                value={averageRating ? Math.round(Number(averageRating)) : 0}
                readonly
                size="sm"
              />
              <p className="mt-1 text-xs font-medium text-muted">
                {reviews.length > 0
                  ? `Based on ${reviews.length} review${reviews.length !== 1 ? "s" : ""}`
                  : "No reviews yet"}
              </p>
            </div>
          </div>
        </div>

        {user && (
          <div
            id="my-profile"
            className="card-premium mx-auto mt-12 max-w-xl scroll-mt-32 p-6 sm:p-8"
          >
            <h3 className="text-lg font-bold">My Profile</h3>
            <div className="mt-4 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-sm font-bold uppercase text-white">
                {displayName.charAt(0)}
              </span>
              <div>
                <p className="font-semibold">{displayName}</p>
                <p className="text-sm text-muted">{user.email}</p>
              </div>
            </div>
          </div>
        )}

        {!user ? (
          <div className="card-premium mx-auto mt-12 max-w-xl p-10 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10">
              <svg className="h-8 w-8 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold">Share Your Experience</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Login to write a review and help others discover quality editing
              services from Kedar Edits.
            </p>
            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              className="btn-primary mt-8 px-8"
            >
              Login to Write a Review
            </button>
          </div>
        ) : (
          <form
            id="reviews-write"
            onSubmit={handleSubmit}
            className="card-premium mx-auto mt-8 max-w-xl scroll-mt-32 p-8 sm:p-10"
          >
            <h3 className="text-xl font-bold">Write a Review</h3>
            <p className="mt-2 text-sm text-muted">
              Signed in as <span className="font-medium text-foreground">{user.email}</span>
            </p>

            <div className="mt-6">
              <label className="mb-2 block text-sm font-semibold">Your Rating</label>
              <StarRating value={rating} onChange={setRating} />
            </div>

            <div className="mt-6">
              <label htmlFor="review-text" className="mb-2 block text-sm font-semibold">
                Your Review
              </label>
              <textarea
                id="review-text"
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Tell us about your experience working with Kedar Edits..."
                className="input-field resize-none"
              />
            </div>

            {error && (
              <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-800/60 dark:bg-red-950/30 dark:text-red-400">
                {error}
              </p>
            )}
            {success && (
              <p className="mt-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-600 dark:border-green-800/60 dark:bg-green-950/30 dark:text-green-400">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary mt-6 w-full py-3.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        )}

        {loadError && (
          <div className="card-premium mx-auto mt-12 max-w-xl border-red-200/60 bg-red-50/50 p-6 text-center dark:border-red-900/50 dark:bg-red-950/20">
            <p className="text-sm font-semibold text-red-600 dark:text-red-400">
              {loadError}
            </p>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand/20 border-t-brand" />
          </div>
        ) : !loadError && reviews.length === 0 ? (
          <div className="card-premium mx-auto mt-12 max-w-xl p-12 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface">
              <svg className="h-8 w-8 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold">No Reviews Yet</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Be the first to share your experience and help others discover
              Kedar Edits.
            </p>
          </div>
        ) : !loadError ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="card card-hover flex flex-col p-7"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-sm font-bold uppercase text-brand">
                      {(review.name || "C").charAt(0)}
                    </span>
                    <div>
                      <p className="font-bold text-foreground">{review.name || "Client"}</p>
                      <p className="text-xs font-medium text-muted">
                        {formatDate(review.createdAt)}
                      </p>
                    </div>
                  </div>
                  <StarRating value={review.rating || 0} readonly size="sm" />
                </div>
                <p className="flex-1 text-sm leading-relaxed text-muted">
                  &ldquo;{review.text}&rdquo;
                </p>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
