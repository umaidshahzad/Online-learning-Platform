import { useEffect, useState } from "react";
import coursesData from "../api/courses.json"; // imported JSON directly

export const Home = () => {
  const [homeCourses, setHomeCourses] = useState([]);

  useEffect(() => {
    setHomeCourses(coursesData); // directly set data
  }, []);

  return (
    <>
      <div className="our-courses-div">
        <h1>Our Courses</h1>
        <h3>You can start Learning by these Courses</h3>
        <div className="some-courses">
          <h4>Web Development</h4>
          <h4>Data Science</h4>
          <h4>Automation</h4>
          <h4>Machine Learning and more..</h4>
        </div>
      </div>

      {/* card */}
      <div className="grid-container">
        {
            homeCourses.map((currCourse)=>{
                return (
                    <>
                    <div className="card" key={currCourse.id}>
                        <div className="thumbnail-div">
                            <img src={currCourse.thumbnail} alt="thumbnail"/>
                        </div>
                        <p><b>Title : </b>{currCourse.title}</p>
                        <p><b>Instructor : </b>{currCourse.instructor}</p>
                        
                        <p><b> Desc : </b>{currCourse.description}</p>
                        <div className="category-language">
                            <p>Category : {currCourse.category} </p>
                            <p>Language: {currCourse.language}</p>

                        </div>
                    </div>
                    
                    </>
                )
            })
        }

      </div>
    </>
  );
};
