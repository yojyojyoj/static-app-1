import Banner from '../components/Banner';
import Highlights from '../components/Highlights';
// import CourseCard from '../components/CourseCard';
import FeaturedMovies from '../components/FeaturedMovies';

export default function Home(){
	const data = {
	       title: "Popcorn Studio",
	       content: "Movies for everyone, everywhere",
	       destination: "/movies",
	       buttonLabel: "Watch now!"
	   }
	
	return (
		<>
			<Banner data = {data}/>
			<FeaturedMovies/>
			<Highlights/>
		</>
		)
}