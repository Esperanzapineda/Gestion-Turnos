import Home from "./views/Home/Home";
import MyAppointments from "./views/MyAppointment/MyAppointments";
import Navbar from "./components/Navbar/Navbar"
import Register from "./views/Register/Register";
import Login from "./views/Login/Login";
import PegeNotFound from "./views/PageNotFound/PageNotFound";
import { Route, Routes} from "react-router-dom";

const  App = () => {

  // const location = useLocation();
  
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={ <Home/> }  /> 
        <Route path="/appointments" element={  <MyAppointments/> }  /> 
        <Route path="/register" element={ <Register/> }  /> 
        <Route path="/login" element={ <Login/> }  /> 
        <Route path="*" element={<PegeNotFound/>}/>
      </Routes>
      
    </>
  )
}

export default App;
