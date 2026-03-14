import course_1 from './assets/course-1.jpg'
import course_2 from './assets/course-2.jpg'
import course_3 from './assets/course-3.jpg'
import Course from './Course'
import { useState } from 'react'

function CourseList() {
        const [courses, setCourses] = useState([
            {id: 1, name: "HTML", price: "$99.99", image: course_1, rating: 4.5 },
            {id: 2, name: "CSS", price: "$100.99", image: course_2, rating: 3 },
            {id: 3, name: "React", price: "$200.99", image: course_3, rating: 4.8 },
            {id: 4, name: "NodeJS", price: "$150.99", image: course_1, rating: 4.2 },
            {id: 5, name: "Python", price: "$120.99", image: course_2, rating: 4.0 },
            {id: 6, name: "Django", price: "$180.99", image: course_3, rating: 4.6 },
            {id: 7, name: "Flask", price: "$110.99", image: course_1, rating: 3.8 },
            {id: 8, name: "Angular", price: "$130.99", image: course_2, rating: 4.1 },
            {id: 9, name: "Vue", price: "$140.99", image: course_3, rating: 4.3 },
            {id: 10, name: "Java", price: "$160.99", image: course_1, rating: 4.4 },
            {id: 11, name: "Spring", price: "$170.99", image: course_2, rating: 4.7 },
            {id: 12, name: "Hibernate", price: "$190.99", image: course_3, rating: 4.9 },
            {id: 13, name: "C++", price: "$80.99", image: course_1, rating: 3.5 },
            {id: 14, name: "C#", price: "$90.99", image: course_2, rating: 4.0 },
            {id: 15, name: "Go", price: "$110.99", image: course_3, rating:4.2 }
        ])

        courses.sort((x,y) => y.rating - x.rating)
        
        function handleDeleteCourse(id) {
            const updatedCourses = courses.filter((course) => course.id !== id);
            setCourses(updatedCourses);
        }

        const courseList = courses.map(
            (course,index) => 
            <Course key={index} name={course.name}
            price={course.price}
            image={course.image}
            rating={course.rating}
            deleteCourse = {handleDeleteCourse}
            id = {course.id}
            show={true} />)

            return (
                <div className="course-list">
                    {courseList}
                </div>  
        )
}

export default CourseList;