import { useParams } from "react-router-dom";
import all_courses from "../api/allcourses.json";
import { useEffect, useState } from "react";

export const Lesson = () => {
    const[enrolled,setEnrolled]=useState();
  const { id } = useParams(); 
  const course = all_courses.find((c) => c.id.toString() === id);

  if (!course) {
    return <h2>You have not enrolled in any course</h2>;
  }
  const user=JSON.parse(localStorage.getItem("user"));
useEffect(() => {
  if (user && course) {
    const enrollments = JSON.parse(localStorage.getItem("enrollments")) || {};

    if (!enrollments[user.email]) {
      enrollments[user.email] = [];
    }
    const alreadyEnrolled = enrollments[user.email].some(
      (c) => c.course_id === course.id
    );

    if (!alreadyEnrolled) {
      const courseData = {
        course_id: course.id,
        course_title: course.title,
        course_instructor: course.instructor,
      };

      enrollments[user.email].push(courseData);
      localStorage.setItem("enrollments", JSON.stringify(enrollments));
      setEnrolled(courseData);
    }
  }
}, [user, course]);

 if(!user){
    return <>
    <center>Plese Log in first</center>
    </>
 }

  return (
    <div className="lesson-details" style={{ width: "70%", margin: "auto", background: "#f9f9f9", padding: "20px", borderRadius: "8px" }}>
      <h1>{course.title}</h1>
      <div className="thumbnail-div-course-details" style={{ textAlign: "center" }}>
        <img 
          src={course.thumbnail} 
          alt={course.title} 
          style={{ width: "70%", borderRadius: "8px", marginBottom: "20px" }} 
        />
      </div>
      <p><b>Instructor:</b> {course.instructor}</p>
      <p><b>Description:</b> {course.description}</p>
      <p><b>Category:</b> {course.category}</p>
      <p><b>Language:</b> {course.language}</p>
      <p><b>Rating:</b> ⭐ {course.rating}</p>

      <h2 style={{ marginTop: "30px" }}>Course Chapters</h2>

      {course.chapters.map((chapter) => (
        <div 
          key={chapter.chap_id} 
          style={{ 
            marginBottom: "40px", 
            padding: "15px", 
            background: "#fff", 
            borderRadius: "6px", 
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)" 
          }}
        >
          <h3>{chapter.title}</h3>
          <p><b>Duration:</b> {chapter.duration}</p>
          <div className="video-container" style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", borderRadius: "8px" }}>
            <iframe
              src={chapter.videoUrl}
              title={chapter.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", borderRadius: "8px" }}
            ></iframe>
          </div>
        </div>
      ))}
    </div>
  );
};
