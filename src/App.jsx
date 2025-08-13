import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import FeedbackChart from "./components/FeedbackChart";
import "./App.css";

export default function App() {
  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = localStorage.getItem("feedbacks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
  }, [feedbacks]);

  const addFeedback = (newFeedback) => {
    setFeedbacks([...feedbacks, newFeedback]);
  };

  return (
    <>
      <Header />
      <main className="container">
        <FeedbackForm addFeedback={addFeedback} />
        <FeedbackChart feedbacks={feedbacks} />
        <FeedbackList feedbacks={feedbacks} />
      </main>
      <Footer />
    </>
  );
}
