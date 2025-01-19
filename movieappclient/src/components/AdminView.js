import { useState, useEffect } from 'react';
import { Button, Table } from 'react-bootstrap';

export default function AdminView({ moviesData, fetchData }) {


    const [movies, setMovies] = useState([])


    //Getting the coursesData from the courses page
    useEffect(() => {
        // console.log(coursesData);

        const moviesArr = moviesData.map(movie => {
            return (
                <tr key={movie._id}>
                    <td>{movie._id}</td>
                    <td>{movie.name}</td>
                    <td>{movie.description}</td>
                    <td>{movie.price}</td>
                    <td className={movie.isActive ? "text-success" : "text-danger"}>
                        {movie.isActive ? "Available" : "Unavailable"}
                    </td>
                    <td className="text-center">
                        {/*<EditCourse course = {course} fetchData = {fetchData}/>*/}
                    </td>
                    {/*<td><ArchiveCourse course={course} isActive={course.isActive} fetchData={fetchData}/></td>*/}
                </tr>
                )
        })

        setMovies(moviesArr)

    }, [moviesData])


    return(
        <>
            <h1 className="text-center my-4"> Admin Dashboard</h1>
            
            <Table striped bordered hover responsive>
                <thead>
                    <tr className="text-center">
                        <th>ID</th>
                        <th>Title</th>
                        <th>Director</th>
                        <th>Year</th>
                        <th>Description</th>
                        <th>Genre</th>
                        <th colSpan="2">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {movies}
                </tbody>
            </Table>    
        </>

        )
}