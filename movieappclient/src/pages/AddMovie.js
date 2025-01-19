import { useState, useEffect, useContext } from 'react';
import { Form,Button } from 'react-bootstrap';
import { Navigate, useNavigate } from 'react-router-dom';

import UserContext from '../context/UserContext';

import { Notyf } from 'notyf';

export default function AddMovie(){

    const notyf = new Notyf();

    const navigate = useNavigate();

    const {user} = useContext(UserContext);

    //input states
    const [title,setTitle] = useState("");
    const [director,setDirector] = useState("");
    const [year,setYear] = useState("");
    const [description,setDescription] = useState("");
    const [genre,setGenre] = useState("");

    function createMovie(e){

        //prevent submit event's default behavior
        e.preventDefault();

        let token = localStorage.getItem('token');
        console.log(token);

        fetch('http://localhost:4000/movies/addMovie',{

            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({

                title: title,
                director: director,
                year: year,
                description: description,
                genre: genre,

            })
        })
        .then(res => res.json())
        .then(data => {

            
            console.log(data);
            if (data) {
                
                setName("")
                setDescription("")
                setPrice(0);

                notyf.success("Movie Added")
                navigate("/movies");
                

            } else {

                notyf.error("Error: Something Went Wrong.")

            }

        })

    }

    return (

            (user.isAdmin === true)
            ?
            <>
                <h1 className="my-5 text-center">Add Movie</h1>
                <Form onSubmit={e => createCourse(e)}>
                    <Form.Group>
                        <Form.Label>Title:</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter Title"
                            required
                            value={title}
                            onChange={e => {setTitle(e.target.value)}}
                        />
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Director:</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter Director"
                            required
                            value={director}
                            onChange={e => {setDirector(e.target.value)}}
                        />
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Year:</Form.Label>
                        <Form.Control
                            type="number"
                            placeholder="Enter Year"
                            required
                            value={year}
                            onChange={e => {setYear(e.target.value)}}
                        />
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Description:</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter Description"
                            required
                            value={description}
                            onChange={e => {setDescription(e.target.value)}}
                        />
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Genre:</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter Genre"
                            required
                            value={genre}
                            onChange={e => {setGenre(e.target.value)}}
                        />
                    </Form.Group>

                    <Button variant="primary" type="submit" className="my-5">Submit</Button>
                </Form>
            </>
            :
            <Navigate to="/" />

    )


}