import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Message from "./components/Message";
import ChatBox from "./components/ChatBox";

function App  ()  {
  return (
    <BrowserRouter>
     <Routes>
      <Route path="/" element={<Login/>} />
      
      <Route path="/register" element={<Register/>}/>

       <Route path="/home" element={<Home/>}/>

       <Route path="/home" element={
         <ProtectedRoute>
             <Home/>
          </ProtectedRoute>
       }
       />
       <Route path="/home" element={
        <ChatBox user="Aman" age={21}>
          <Home />
        </ChatBox>
       }/>
       <Route path="/home" element={
        <Message>
          <Home/>
        </Message>
       }/>
      </Routes> 
    </BrowserRouter>
  );
}

export default App;
