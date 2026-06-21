import MiniPlayer from "../components/ MiniPlayer";
import HeroBanner from "../components/herobanner";
import MovieRow from "../components/MovieRow";
import NavBar from "../components/navbar";
import SideBar from "../components/sidebar";
import SongRow from "../components/SongRow";
function Home(){
    return(
       
      <>
      <div className="home"><SideBar />
      <div className="content">
           <NavBar />
      <HeroBanner />
      <MovieRow />
      <MiniPlayer />
   
    
      <SongRow /></div></div>
      </>
    )
}

export default Home




   