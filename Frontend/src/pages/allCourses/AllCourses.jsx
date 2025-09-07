// AllCourses.jsx - Improved Version
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AllCourses.css";
import bkash from "../assets/bkash.png";
import nagad from "../assets/nagad.png";

const AllCourses = () => {
  // Get student data from localStorage (Note: In production, consider using React state management)
  const stored = localStorage.getItem("userData");
  const studentId = stored ? JSON.parse(stored)._id : null;

  // Main state
  const [availableCourses, setAvailableCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDept, setFilterDept] = useState("all");

  // Popup states
  const [showPopup, setShowPopup] = useState(false);
  const [popupStep, setPopupStep] = useState(1);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [phone, setPhone] = useState("");
  const [enteredAmount, setEnteredAmount] = useState("");
  const [amountError, setAmountError] = useState("");
  const [enrolling, setEnrolling] = useState(false);

  // Fetch all courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:5000/courses");
        if (!response.ok) throw new Error("Failed to fetch courses");
        const courses = await response.json();
        setAvailableCourses(courses);
      } catch (error) {
        console.error("Error fetching courses:", error);
        alert("Failed to load courses. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // Fetch enrolled courses
  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      if (!studentId) return;

      try {
        const response = await fetch(
          `http://localhost:5000/student/${studentId}/courses`
        );
        if (!response.ok) throw new Error("Failed to fetch enrolled courses");
        const enrolled = await response.json();
        setEnrolledCourses(enrolled);
      } catch (error) {
        console.error("Error fetching enrolled courses:", error);
      }
    };

    fetchEnrolledCourses();
  }, [studentId]);

  // Search and filter logic
  const filteredCourses = availableCourses.filter((course) => {
    const matchesSearch = course.Course_Name.toLowerCase().includes(
      searchQuery.toLowerCase()
    );
    const matchesDept =
      filterDept === "all" || course.Department === filterDept;
    return matchesSearch && matchesDept;
  });

  // Check if course is already enrolled
  const isEnrolled = (courseId) => {
    return enrolledCourses.some((course) => course._id === courseId);
  };

  // Get unique departments for filter dropdown
  const uniqueDepartments = [
    ...new Set(availableCourses.map((c) => c.Department)),
  ];

  // Open enrollment flow
  const openEnrollFlow = (course) => {
    if (isEnrolled(course._id)) {
      alert("You are already enrolled in this course!");
      return;
    }

    setSelectedCourse(course);
    setPopupStep(1);
    setEnteredAmount(course.price.toString());
    setAmountError("");
    setPhone("");
    setPaymentMethod(null);
    setShowPopup(true);
  };

  // Reset all popup states
  const cancelAll = () => {
    setShowPopup(false);
    setPopupStep(1);
    setSelectedCourse(null);
    setPhone("");
    setPaymentMethod(null);
    setEnteredAmount("");
    setAmountError("");
    setEnrolling(false);
  };

  // Handle step 1 confirmation
  const handleStep1Yes = () => {
    setPopupStep(2);
  };

  // Choose payment method
  const choosePayment = (method) => {
    setPaymentMethod(method);
    setPopupStep(3);
  };

  // Validate phone number
  const isValidPhone = (phone) => {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ""));
  };

  // Handle final enrollment
  const handleFinalEnroll = async () => {
    // Validation
    if (!phone.trim()) {
      alert("Please enter your phone number");
      return;
    }

    if (!isValidPhone(phone)) {
      alert("Please enter a valid phone number");
      return;
    }

    if (enteredAmount !== selectedCourse.price.toString()) {
      setAmountError(`Please enter exactly ₹${selectedCourse.price}`);
      return;
    }

    try {
      setEnrolling(true);
      const response = await fetch(
        `http://localhost:5000/student/${studentId}/courses/${selectedCourse._id}/enroll`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            paymentMethod,
            phone,
            amount: enteredAmount,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Enrollment failed");
      }

      // Update enrolled courses
      setEnrolledCourses((prev) => [...prev, selectedCourse]);
      alert("🎉 Enrollment successful! Welcome to the course!");
    } catch (error) {
      console.error("Enrollment error:", error);
      alert(`Enrollment failed: ${error.message}`);
    } finally {
      setEnrolling(false);
      cancelAll();
    }
  };

  // Handle keyboard events for accessibility
  const handleKeyPress = (e, action) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  if (loading) {
    return (
      <div className="all-courses-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading courses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="all-courses-page">
      <h1 className="page-title">All Courses</h1>

      {/* Search & Filter Section */}
      <div className="search-filter">
        <input
          type="text"
          placeholder="Search courses by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select
          value={filterDept}
          onChange={(e) => setFilterDept(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Departments</option>
          {uniqueDepartments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* Results Summary */}
      <div className="results-summary">
        <p>
          Showing {filteredCourses.length} of {availableCourses.length} courses
          {searchQuery && ` for "${searchQuery}"`}
          {filterDept !== "all" && ` in ${filterDept}`}
        </p>
      </div>

      {/* Courses List */}
      <div className="courses-grid">
        {filteredCourses.length === 0 ? (
          <div className="no-courses">
            <h3>No courses found</h3>
            <p>
              {searchQuery || filterDept !== "all"
                ? "Try adjusting your search or filter criteria"
                : "No courses are currently available"}
            </p>
          </div>
        ) : (
          filteredCourses.map((course) => {
            const enrolled = isEnrolled(course._id);
            return (
              <div>
                <div
                  key={course._id}
                  className={`course-card ${enrolled ? "enrolled" : ""}`}
                >
                  <div className="course-info">
                    <div className="course-main">
                      <div className="course-code">{course.Course_Initial}</div>
                      <h3>{course.Course_Name}</h3>
                      {enrolled && (
                        <span className="enrolled-badge">✓ Enrolled</span>
                      )}
                    </div>

                    <div className="course-details">
                      <div className="detail-item">
                        <div className="detail-label">Credits</div>
                        <div className="detail-value">{course.Credit}</div>
                      </div>
                      <div className="detail-item">
                        <div className="detail-label">Department</div>
                        <div className="detail-value department">
                          {course.Department}
                        </div>
                      </div>
                      <div className="detail-item">
                        <div className="detail-label">Price</div>
                        <div className="detail-value price">
                          ₹{course.price}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="course-actions">
                  <button
                    className={`add-btn ${enrolled ? "enrolled-btn" : ""}`}
                    onClick={() => openEnrollFlow(course)}
                    disabled={enrolled}
                  >
                    {enrolled ? "✓ Enrolled" : "Enroll Now"}
                  </button>

                  <Link
                    to={`/course/${encodeURIComponent(
                      course.Course_Name
                    )}/studentdash`}
                    className="details-btn"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Enrollment Popup */}
      {showPopup && selectedCourse && (
        <div
          className="popup-overlay"
          onClick={(e) => e.target === e.currentTarget && cancelAll()}
        >
          <div className="popup-box">
            {/* STEP 1: Confirmation */}
            {popupStep === 1 && (
              <>
                <h3>Confirm Enrollment</h3>
                <div className="course-summary">
                  <p>
                    <strong>{selectedCourse.Course_Name}</strong>
                  </p>
                  <p>Department: {selectedCourse.Department}</p>
                  <p>Credits: {selectedCourse.Credit}</p>
                  <p className="amount">Amount: ₹{selectedCourse.price}</p>
                </div>
                <p>Do you want to proceed with enrollment?</p>
                <div className="popup-buttons">
                  <button onClick={handleStep1Yes}>Yes, Continue</button>
                  <button onClick={cancelAll}>Cancel</button>
                </div>
              </>
            )}

            {/* STEP 2: Payment Method */}
            {popupStep === 2 && (
              <>
                <h3>Choose Payment Method</h3>
                <p>
                  Amount due: <strong>₹{selectedCourse.price}</strong>
                </p>
                <div className="payment-options">
                  <img
                    src={bkash}
                    alt="bKash"
                    onClick={() => choosePayment("bkash")}
                    onKeyPress={(e) =>
                      handleKeyPress(e, () => choosePayment("bkash"))
                    }
                    className="payment-icon"
                    tabIndex="0"
                    role="button"
                  />
                  <img
                    src={nagad}
                    alt="Nagad"
                    onClick={() => choosePayment("nagad")}
                    onKeyPress={(e) =>
                      handleKeyPress(e, () => choosePayment("nagad"))
                    }
                    className="payment-icon"
                    tabIndex="0"
                    role="button"
                  />
                </div>
                <div className="popup-buttons">
                  <button onClick={cancelAll}>Cancel</button>
                </div>
              </>
            )}

            {/* STEP 3: Payment Details */}
            {popupStep === 3 && (
              <>
                <h3>Complete Payment</h3>
                <div className="payment-summary">
                  <p>
                    Course: <strong>{selectedCourse.Course_Name}</strong>
                  </p>
                  <p>
                    Amount: <strong>₹{selectedCourse.price}</strong>
                  </p>
                  <p>
                    Method: <strong>{paymentMethod?.toUpperCase()}</strong>
                  </p>
                </div>

                <div className="input-group">
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                  <input
                    type="number"
                    placeholder={`Enter amount: ₹${selectedCourse.price}`}
                    value={enteredAmount}
                    onChange={(e) => {
                      setEnteredAmount(e.target.value);
                      if (amountError) setAmountError("");
                    }}
                    required
                  />
                </div>

                {amountError && <div className="error">{amountError}</div>}

                <div className="popup-buttons">
                  <button onClick={handleFinalEnroll} disabled={enrolling}>
                    {enrolling ? "Processing..." : "Complete Enrollment"}
                  </button>
                  <button onClick={cancelAll} disabled={enrolling}>
                    Cancel
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllCourses;
