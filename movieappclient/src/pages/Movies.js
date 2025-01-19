import { useState, useEffect, useContext } from 'react';
import AdminView from '../components/AdminView';
import MovieCard from '../components/MovieCard';
import UserView from '../components/UserView';
// import coursesData from '../data/coursesData';

import UserContext from '../context/UserContext';

export default function Movies() {

    const {user} = useContext(UserContext);

    // Checks to see if the mock data was captured
    // console.log(coursesData);
    // console.log(coursesData[0]);

    const [movies, setMovies] = useState([]);

    const fetchData = () => {
        let fetchUrl = user.isAdmin === true ? "http://localhost:4000/movies/getMovies" : "http://localhost:4000/movies/getMovies";

        //get all active courses
        fetch(fetchUrl, {
            headers : {
                'Authorization' : `Bearer ${localStorage.getItem('token')}`
            }
        })
        .then(res => res.json())
        .then(data => {
            
            // console.log(data);

            // Sets the "courses" state to map the data retrieved from the fetch request into several "CourseCard" components
            setMovies(data);

        });
    }

    useEffect(() => {
        fetchData();

    }, [user]);

    return(
        (user.isAdmin === true)
        ?
            <AdminView moviesData={movies} fetchData = {fetchData} />
        :
            <UserView moviesData={movies} />
    )
}