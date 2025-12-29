import React from 'react';
import User from './getUser/User'; 
import AddUser from './adduser/AddUser';  
import {RouterProvider,createBrowserRouter} from "react-router-dom"; //RouterProvider is a component that takes a router object as a prop and renders the router object 
import './App.css'; 
import Update from './updateuser/Update';
function App() {
  const route=createBrowserRouter([ //createBrowserRouter is a function that takes an array of objects as an argument
    {
      path:"/",
      element:<User/>
    },
    {
      path:"/adduser",
      element:<AddUser/>  
    },
    {
      path:"/update/:id",
      element:<Update/>   
    }
  ])
    return(
        <div className="App">
          <RouterProvider router={route}/> 
        </div>
    )
  

}
export default App;
