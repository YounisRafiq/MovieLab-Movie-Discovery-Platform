import React, { useEffect, useState } from "react";
import "./card.css";
import Navbar from "./Navbar";
import Heading from "./Heading";



const Cards = ({category : initialcategory}) => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [category, setCategory] = useState(initialcategory);
  const [Loading, setLoading] = useState(false);




  const getApiByCategory = (category) => {
    switch (category) {
      case "popular":
        return "/movie/popular";
      case "top_rated":
        return "/movie/top_rated";
      case "now_playing":
        return "/movie/now_playing";
      case "upcoming":
        return "/movie/upcoming";
      case "trending":
        return "/trending/movie/week";
      default:
        return "/movie/popular",
        "/movie/top_rated",
        "/movie/now_playing",
        "/movie/upcoming",
        "/trending/movie/week"
    }
  };

     const capitalizeFirstLetter = (text) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  };
 
  useEffect(() => {
    async function handleApi() {
      setLoading(true);

      const endpoint = getApiByCategory(category);

      const api = `https://api.themoviedb.org/3${endpoint}?api_key=3331cacf24a5ebc05ef1e433852fdb75&page=${page}`;
      setLoading(true);

      const response = await fetch(api);
      const data = await response.json();
      console.log(data);
      setMovies(data.results);
      setTotalPages(data.total_pages);
      setLoading(false);
      document.title = capitalizeFirstLetter(category) + ' Movies'
    }

    handleApi();
  }, [category, page]);


  const handleNext = () => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <>
      <Navbar setCategory={setCategory} />
      <Heading category = {category}/>
      <div className="cardo"
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
          paddingTop : '170px'

        }}
      >
        {Loading && (
          <div className="spinner-border text-danger" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        )}

        {!Loading &&
          movies.map((movie) => (
            <div
              className="card"
              key={movie.id}
              style={{ width: "18rem", position: "relative" }}
            >
              <span
                className="translate-middle badge rounded-pill bg-danger"
                style={{ position: "absolute", left: "30%", top: "10px" }}
              >
                {"Release Date: " + movie.release_date}
              </span>
              <img
                src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`}
                className="card-img-top"
                alt={movie.title}
              />
              <div className="card-body">
                <h5 className="card-title">{movie.title}</h5>
                <hr />
                <p className="card-text">
                  {movie.overview.length > 80
                    ? movie.overview.slice(0, 80) + "..."
                    : movie.overview}
                </p>
                <p>
                  <span style={{ fontWeight: "700" }}>Popularity</span> :{" "}
                  {movie.popularity}
                </p>
                <p>
                  <span style={{ fontWeight: "700" }}>Language</span> :{" "}
                  {movie.original_language}
                </p>
                <a   href={`https://www.themoviedb.org/movie/${movie.id}`} target="blank" style={{padding : '5px 10px' , background : 'red' , border : 'none' , textDecoration : 'none' ,  fontSize : "13px" , borderRadius : '10px' ,color : 'whitesmoke' , cursor : 'pointer'}}>Show More</a>
              </div>
            </div>
          ))}

        {!Loading && page < totalPages && (
          <div className="btn-next">
          <button className="next-btn"
            onClick={handleNext}
            style={{
              marginTop: "40px",
              textDecoration: "none",
              color: "white",
              backgroundColor: "#4A154B",
              padding: "10px 20px",
              border: "none",
              marginBottom : '20px',
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Next
          </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cards;
