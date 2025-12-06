import { NavLink, useParams } from "react-router"
import all_courses from "../api/allcourses.json";
export const Course_Details =()=>{
    const {id}=useParams();
    const course=all_courses.find((c)=>c.id.toString()==id );
    if(!course){
        return(
            <>
            <h2> Course Not Found</h2>
            
            </>
        )
    }

    return (
        <>
            <div className="course-details">
      <h1>{course.title}</h1>
      <div className="thumbnail-div-course-details">
      <img src={course.thumbnail} alt={course.title} />
      </div>
      <p><b>Instructor:</b> {course.instructor}</p>
      <p><b>Description:</b> {course.description}</p>
      <p><b>Category:</b> {course.category}</p>
      <p><b>Language:</b> {course.language}</p>
      <p><b>Rating : </b> {course.rating}</p>
      <NavLink to={`/lesson/${course.id}`}><button className="go-to-lesson-btn">Enroll</button></NavLink>
    </div>
        </>
    )
}