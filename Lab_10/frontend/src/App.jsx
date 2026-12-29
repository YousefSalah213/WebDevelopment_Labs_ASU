import { useState, useEffect } from "react";

function App() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("https://webdevelopmentlabsasu-production.up.railway.app/courses")
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  return (
    <div>
      <h1>Course Management</h1>

      {courses.map(course => (
        <div key={course._id}>
          <h2>{course.title}</h2>
          <p>{course.description}</p>
          <p>Instructor: {course.instructor}</p>
          <p>Price: {course.price}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;