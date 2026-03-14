import HTML from "./assets/course-1.jpg";
import React, { useState } from "react";
import propTypes from "prop-types";


function Course(props) {

    const [updatedPrice, setupdatedPrice] = useState(props.price);

    function onBuyClick(discount) {
        console.log("Buy course " + props.name + " with discount of " + discount + "%")
        const discountAmount = (discount / 100) * parseFloat(props.price.substring(1));
        const newPrice = parseFloat(props.price.substring(1)) - discountAmount;
        setupdatedPrice(newPrice.toFixed(2));
    }

    if(props.show) {
            return (
                <div className="course-card">
                    <img src={props.image} alt="Course Image" />
                    <h3>{props.name}</h3>
                    <p>Price: {updatedPrice}</p>
                    <p> {props.rating} </p>
                    <button onClick={() =>{onBuyClick(10)}}>Buy now with discount</button>
                    <button onClick={() => props.deleteCourse(props.id)}>Delete Course</button>
                </div>
            )
        }
        else {
            return (
                <div className="course-card">
                    <h3>Course not available</h3>
                </div>
            )
        }
}
export default Course;