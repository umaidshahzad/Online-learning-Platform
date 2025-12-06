import { useEffect, useState } from "react";
import all_courses from "../api/allcourses.json";
import { NavLink } from "react-router";

export const Courses = () => {
  const [allCourses_data, setAllCourses] = useState([]);

  useEffect(() => {
    setAllCourses(all_courses);
  }, []);
const handleKnowMore=(id)=>{
return <h1>Hello</h1>
}
  return (
    <>
      <div className="grid-container">
        {allCourses_data.map((currCourse) => {
          return (
            <div className="card" key={currCourse.id}>
              <div className="thumbnail-div">
                <img src={currCourse.thumbnail} alt="thumbnail" />
              </div>
              <p>
                <b>Title:</b> {currCourse.title}
              </p>
              <p>
                <b>Instructor:</b> {currCourse.instructor}
              </p>
              <p>
                <b>Desc:</b> {currCourse.description}
              </p>
              <div className="category-language">
                <p>Category: {currCourse.category}</p>
                <p>Language: {currCourse.language}</p>
              </div>
              <NavLink to={`/course-details/${currCourse.id}`}><button className="card-btn" onClick={()=>handleKnowMore(id)}>Know More</button></NavLink>
            </div>
          );
        })}
      </div>
    </>
  );
};
