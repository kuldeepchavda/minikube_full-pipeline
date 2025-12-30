import './App.css'
import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom"
function Testing_route(){
  return (
    <>
    
    <h1>
      This is redirected page...
    </h1>
  <Link to="/"> Home link  </Link>
    </>
  )
}

function Home(){
  return(
    <>
    
	<h1> Main(Second branch) Branch.</h1>
  <Link to="/test"> Test link  </Link>
</>
  )
}

function App() { 

  return (
    <>
  <Routes>
    <Route  path="/" element={<Home/>}/>
    <Route  path="/test" element={<Testing_route/>}/>
  </Routes>
    </>
  )
}

export default App
