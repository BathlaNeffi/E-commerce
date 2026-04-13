import './App.css';
import Nav from './components/nav/Nav';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import CustomUserInfoProvider from './userInfoContext';
import SignUp from  "./pages/signUp/SignUp"
import SignIn from "./pages/signIn/SignIn";
import { ToastContainer } from 'react-toastify';
import Home from "./pages/home/home";
import CartModal from './pages/CartModal/CartModal';
import Orders from './pages/orders/Orders';


function App() {

  const routes=[
    {path:"/",element:<Nav/>,
      children:[
        {index:true,element:<Home/>},
        {path:"sign-in" ,element:<SignIn/>},
        {path:"sign-up" ,element:<SignUp/>},
        {path:"cart",element:<CartModal/>},
        {path:"orders",element:<Orders/>}
      ]
    },
    
  ]

  const router=createBrowserRouter(routes);


  return (
    <div className="App">
      <CustomUserInfoProvider>
      <RouterProvider router={router} />
      <ToastContainer autoClose={100}/>
      </CustomUserInfoProvider>
      
    </div>
  );
}

export default App;
