// import AppNavBar.js
import AppNavBar from './components/AppNavBar';
// import Banner from  './components/Banner';
// import Highlights from './components/Highlights';

import Home from './pages/Home';
import Movies from './pages/Movies';
// import News from './pages/News';
import Register from './pages/Register';
import Login from './pages/Login';
import Logout from './pages/Logout';
import Error from './pages/Error';
// import Profile from './pages/Profile';
import MovieView from './pages/MovieView';
// import AddCourse from './pages/AddCourse';


import { Container } from 'react-bootstrap';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';

import {useState, useEffect} from 'react';

function App() {
    // State hook for the user state is defined here to allow it to have a global scope
    // This can be achieve using react context
    //this will be used to store user information and will be used for validating if a user is logged in on the app or not.
    const [user, setUser] = useState({
      id: null,
      isAdmin: null
    })

    //function for clearing localstorage on logout
    function unsetUser(){
      localStorage.clear();
    }


    /*useEffect(() => {
      console.log(user);
      console.log(localStorage);
      
    }, [user])*/

    // This fetch the user details to set as its user state.
    useEffect(()=> {
        //fetch to retrieve the user details
      
      if(localStorage.getItem('token')){
          fetch('http://localhost:4000/users/details', {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          })
          .then(response => response.json())
          .then(data => {
              console.log(data._id);

              if(data._id === undefined){
                setUser({
                  id:null,
                  isAdmin: null
                })
              }else{
                setUser({
                  id: data._id,
                  isAdmin: data.isAdmin
                })
              }
          })

      }else{
        setUser({
          id: null,
          isAdmin:null
        })
        
      }

    }, [])



  return (
    <>
        <UserProvider value = {{user, setUser, unsetUser}}>
            <Router>
              <AppNavBar/>
              <Container>
                <Routes>
                  <Route path="/" element={<Home/>} />
                  <Route path="/movies" element={<Movies/>} />
                  <Route path="/register" element={<Register/>} />
                  <Route path="/login" element={<Login />} />
                  {/*<Route path="/logout" element={<Logout />} />            */}
                  <Route path="/movies/:movieId" element={<MovieView />} />
                  <Route path="/addMovie" element={<addMovie />} />
                  <Route path="*" element={<Error />} />
                </Routes>
              </Container>
            </Router>
        </UserProvider>
    </>
  );
}

export default App;
