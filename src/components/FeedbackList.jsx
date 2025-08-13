import React from "react";

export default function FeedbackList({ feedbacks }) {
  if (feedbacks.length === 0) {
    return <p className="no-feedback">No feedback submitted yet.</p>;
  }

  return (
    <div className="feedback-list">
      <h2>All Feedback</h2>
      <div className="feedback-grid">
        {feedbacks.map((f, index) => (
          <div key={index} className="feedback-card card">
            <h3>{f.name} - {f.rating}★</h3>
            <p>{f.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
