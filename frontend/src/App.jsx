import { Box} from "@chakra-ui/react";
import { Route,Routes } from "react-router-dom";
import CreatePage from "./pages/CreatePage.jsx";
import Homepage from "./pages/Homepage.jsx";
import NavBar from "./components1/NavBar.jsx";
import { useColorModeValue } from "./components/ui/color-mode.jsx";
import { Toaster } from "./components/ui/toaster"; 

function App() {
  return (
    <Box minH={"100vh"}bg = {useColorModeValue("gray.100","gray.900")}>
    <NavBar/> 
    <Toaster/>
    <Routes>
      <Route path = "/" element = {<Homepage/>}/>
      <Route path = "/create" element = {<CreatePage/>}/>
    </Routes>
    </Box>
  );
}

export default App;
