import Course from './Course'
import { useEffect, useState } from 'react'

function CourseList() {
        const [courses, setCourses] = useState(null)

        const [sortBy, setSortBy] = useState("price")

        const [error, setError] = useState(null);

        useEffect(() => { setTimeout(() => {
            fetch('http://localhost:3000/courses')
            .then(
                response => {
                    if (!response.ok) {
                        throw new Error("Network response was not ok", response.statusText);
                    }
                    return response.json();
                })
            .then(data => {
                setCourses(data);
            }).catch(error => {
                setError(error);
            });
        },2000) }, []);

        
        function handleDeleteCourse(id) {
            const updatedCourses = courses.filter((course) => course.id !== id);
            setCourses(updatedCourses);
        }
        if(courses === null) {
            if(error) {
                return <div>Error: {error.message}</div>
            }
            return <div>Loading...</div>
        }

        const courseList = courses.map(
            (course,index) => {
                return (
                    <Course key={index} name={course.name}
                        price={course.price}
                        image={course.image}
                        rating={course.rating}
                        deleteCourse={handleDeleteCourse}
                        id={course.id}
                        show={true} />
                )
            })

            return (
                <div className="course-list">
                    {courseList}
                    <button onClick={() => setSortBy("name")}>Sort by name</button>
                    <button onClick={() => setSortBy("price")}>Sort by price</button>
                </div>  
        )
}

export default CourseList;