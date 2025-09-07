// CourseInfo.jsx - Redesigned version with Reviews
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../CSS/Courses.css";

function CourseInfo() {
  const stored = localStorage.getItem("userData");
  const studentId = stored ? JSON.parse(stored)._id : null;

  const { courseName, returnto } = useParams();
  const navigate = useNavigate();

  const [courseDetails, setCourseDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- Reviews state ---
  const [reviews, setReviews] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [editingReviewId, setEditingReviewId] = useState(null);

  // Fetch course details
  useEffect(() => {
    fetch(`http://localhost:5000/course/${encodeURIComponent(courseName)}`)
      .then((response) => response.json())
      .then((data) => {
        setCourseDetails(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching course details:", error);
        setLoading(false);
      });
  }, [courseName]);

  // Fetch reviews for this course
  useEffect(() => {
    if (courseDetails?._id) {
      axios
        .get(`http://localhost:5000/api/reviews`)
        .then((res) => {
          const courseReviews = res.data.filter(
            (r) => r.courseId === courseDetails._id
          );
          setReviews(courseReviews);
        })
        .catch((err) => console.error("Error fetching reviews:", err));
    }
  }, [courseDetails]);

  // Handle add/edit review
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      if (editingReviewId) {
        // Update existing review
        await axios.put(`http://localhost:5000/api/reviews/${editingReviewId}`, {
          comment: newComment,
        });
        setReviews((prev) =>
          prev.map((r) =>
            r._id === editingReviewId ? { ...r, comment: newComment } : r
          )
        );
        setEditingReviewId(null);
      } else {
        // Create new review
        const res = await axios.post("http://localhost:5000/api/reviews", {
          studentId,
          courseId: courseDetails._id,
          comment: newComment,
        });
        setReviews((prev) => [res.data.review, ...prev]);
      }
      setNewComment("");
    } catch (err) {
      console.error("Error submitting review:", err);
    }
  };

  // Handle edit
  const handleEdit = (review) => {
    setEditingReviewId(review._id);
    setNewComment(review.comment);
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/reviews/${id}`);
      setReviews((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      console.error("Error deleting review:", err);
    }
  };

  const handleBack = () => {
    navigate(`/${returnto}`);
  };

  if (loading) {
    return <div className="loading-container">Loading course details...</div>;
  }

  if (!courseDetails) {
    return <div className="not-found-container">Course not found!</div>;
  }

  return (
    <div className="detail-page">
      <div className="detail-card">
        <h2 className="detail-title">Course Information</h2>
        <div className="detail-content">
          <p>
            <strong>Course:</strong> {courseDetails.Course_Name}
          </p>
          <p>
            <strong>Code:</strong> {courseDetails.Course_Initial}
          </p>
          <p>
            <strong>Credits:</strong> {courseDetails.Credit}
          </p>
          <p>
            <strong>Department:</strong> {courseDetails.Department}
          </p>
          <p>
            <strong>Instructor:</strong> {courseDetails.Instructor}
          </p>
          <p>
            <strong>Prerequisites:</strong> {courseDetails.Prerequisites}
          </p>
          <p>
            <strong>Description:</strong> {courseDetails.Description}
          </p>
          <p>
            <strong>Schedule:</strong> {courseDetails.Schedule}
          </p>
          <p>
            <strong>Location:</strong> {courseDetails.Location}
          </p>
          <p>
            <strong>Enrollment:</strong> {courseDetails.Enrollment}
          </p>
          <p>
            <strong>Difficulty:</strong> {courseDetails.Difficulty}
          </p>
          <p>
            <strong>Exam Format:</strong> {courseDetails.Exam_Format}
          </p>
        </div>

        {/* --- Reviews Section --- */}
        <div className="reviews-section">
          <h3 className="reviews-title">Student Reviews</h3>

          {/* Review form */}
          <form onSubmit={handleReviewSubmit} className="review-form">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write your review..."
              rows="3"
            ></textarea>
            <button type="submit" className="submit-review">
              {editingReviewId ? "Update Review" : "Post Review"}
            </button>
          </form>

          {/* Reviews list */}
          {reviews.length === 0 ? (
            <p className="no-reviews">No reviews yet.</p>
          ) : (
            <ul className="reviews-list">
              {reviews.map((review) => (
                <li key={review._id} className="review-item">
                  <p>{review.comment}</p>
                  <small>
                    Posted on{" "}
                    {new Date(review.createdAt).toLocaleDateString()}
                  </small>
                  {review.studentId === studentId && (
                    <div className="review-actions">
                      <button onClick={() => handleEdit(review)}>Edit</button>
                      <button onClick={() => handleDelete(review._id)}>
                        Delete
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button className="back-button" onClick={handleBack}>
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default CourseInfo;
