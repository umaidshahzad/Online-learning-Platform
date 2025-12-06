export const Dashboard = () => {
  // Get the logged-in user
  const user = JSON.parse(localStorage.getItem("user"));
  // Get enrollments
  const enrollments = JSON.parse(localStorage.getItem("enrollments")) || {};

  if (!user) {
    return <center>Please Log-in first !</center>;
  }

  // Get courses of the logged-in user
  const userCourses = enrollments[user.email] || [];

  return (
    <div style={{ width: "70%", margin: "auto", padding: "20px" }}>
      <h1>Welcome, {user.name} 👋</h1>
      <h2>Your Enrolled Courses:</h2>

      {userCourses.length === 0 ? (
        <p>You have not enrolled in any course yet.</p>
      ) : (
        <ul>
          {userCourses.map((course) => (
            <li key={course.course_id}>
              <b>{course.course_title}</b> - {course.course_instructor}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
