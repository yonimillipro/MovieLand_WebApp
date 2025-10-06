import { useState, useEffect } from "react";
import "./App.css";
import SearchIcon from "./search.svg";
import MovieCard from "./MovieCard";

//38907a88
// const allMovies= async()=>{
//   const response = await fetch('https://www.omdbapi.com/?i=tt3896198&apikey=38907a88');
//   const data = await response.json();
//    console.log(data);
// }

//const API_URL = "http://www.omdbapi.com?apikey=d3dd927";
const API_URL = "http://www.omdbapi.com/?apikey=d3dd927";
// const movie1 = {
//   Title: "Spiderman",
//   Year: "2010",
//   imdbID: "tt1785572",
//   Type: "movie",
//   Poster: "N/A",
// };
const App = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const searchMovies = async (title) => {
    const response = await fetch(`${API_URL}&s=${title}`);
    const data = await response.json();
    //console.log(data)
    setMovies(data.Search);
  };
  useEffect(() => {
    searchMovies("home alone");
  }, []);

  //
  return (
    <div className="app">
      <h1>MoviesLand</h1>
      <div className="search">
        <input
          //type='search'
          value={searchTerm}
          placeholder="Search for movies..."
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <img
          src={SearchIcon}
          alt="search"
          onClick={() => searchMovies(searchTerm)}
        />
      </div>
      {movies?.length > 0 ? (
        <div className="container">
          {movies.map((movie, key) => (
            <div key={movie.imdbID}>
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No movie found.</h2>
        </div>
      )}
    </div>
  );
};

export default App;

/*
       <div className='container'>   
             <MovieCard movies={movie1} />
         </div>    
*/

// const Fullname = (fname,lname) =>{
//   return fname+" "+lname;
// }

//  function yonisAge(){
//   return 23;
//  }

//  const Person = (props) =>{
//   return(
//     <>

//     <h1>FirstName:{props.fname}</h1>
//     <h1>MiddleName:{props.mname}</h1>
//     <h1>LastName:{props.lname}</h1>
//     <h2>Age:{props.age}</h2>
//     <h3>Sex:{props.sex}</h3>
//     </>
//   )
//  }

//  const Movie = ({titel,description,rate}) =>{
//      return (
//      <>
//       <h1>{titel}</h1>
//       <textarea>
//         <strong>
//         {description}
//         </strong>
//       </textarea>
//       <p><strong>rate:{rate}</strong></p>
//       </>
//      )
// }

// function App() {
//    var name = 'YoniMan';
//    name=null;
//    name="mest asha";

//    const [count ,setCount] = useState (0);

//    //this state works when the page load and if the parameter array of dependencie use to update after the page load's
//      //Ex:-[count] this means  everytime th count change the setCount func will called

//     useEffect(() =>{
//       setCount(100);

//     },[])
//   return (
//    <div className="App">
//     <Movie titel={'The Mummy'} description={'old egyption store '} rate={8.3}/>
//      <Person fname="yoni" mname="Milli" lname="taff" age='23'  sex='M'/>
//         <button style={{color:'red', backgroundColor:'ButtonFace', width:'3em' , height:'3em' }} onClick={()=> setCount((prevCount)=>prevCount - 2.5) }><b>-</b></button>
//          <h1>{count}</h1>
//         <button style={{color:'green', backgroundColor:'ButtonShadow', width:'3em' , height:'3em' }} onClick={()=> setCount((prevCount)=>prevCount + 5) }><b>+</b></button>

//     {name ? (
//         <>
//          <h1>hello {name}</h1>
//          </>
//       ):(
//         <div>
//         <h1>test1</h1>
//         <h1>test2</h1>
//          </div>
//       )
//     }
//         <h1>FullName:{Fullname("yoni","milli")} </h1>

//         <h1>Age:{yonisAge()} </h1>
//        <label><b>Male</b>:
//         <input type='radio' name='gender' />
//         </label>

//        <label><b>Female</b>:
//         <input type='radio' name='gender' />
//         </label>

//         </div>
//   );
// }
