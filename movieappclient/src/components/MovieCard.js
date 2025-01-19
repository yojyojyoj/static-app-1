import { Card, Button } from 'react-bootstrap';
// import useState Hook from react:
import { useState } from'react';

import {Link} from 'react-router-dom';

export default function MovieCard({movieProp}) {

    // console.log(props)

    const { name, description, price, _id} = movieProp;

    // Use the state hook for this component to be able to store its state/enrollment
    //state are used to keep track of information related to individual component
    // Syntax: 
        //const [getter, setter] = useState(initialGetterValue);

        // setCount is a setter function to reassign the value of the count state
    const [count, setCount] = useState(0);
    const [slots, setSlot] = useState(10);

    function enroll(){
        setCount(count + 1);
        console.log('The current value of count is ' + count)
    }

    function enroll() {
            if(slots === 0) {
                alert("No more slots available");
            } else {
                setCount(count + 1);
                setSlot(slots - 1);
            }
        }


    
    return (
        <Card className = "my-3">
            <Card.Body>
                <Card.Title>{name}</Card.Title>
                <Card.Subtitle>Description:</Card.Subtitle>
                <Card.Text>{description}</Card.Text>
                <Card.Subtitle>Price:</Card.Subtitle>
                <Card.Text>{price}</Card.Text>

                <Card.Subtitle>Enrollees:</Card.Subtitle>
                <Card.Text>{count}</Card.Text>

                <Card.Subtitle>Available Slots:</Card.Subtitle>
                <Card.Text>{slots}</Card.Text>

                <Link className = "btn btn-primary" to = {`/courses/${_id}`} >Details</Link>
            </Card.Body>
        </Card>
    )
}