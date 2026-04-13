import { createContext, useContext, useEffect, useState } from "react";
import { db } from "./firbaseInit";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import {
  serverTimestamp,
  doc,
  getDoc,
  updateDoc,
  arrayUnion,
  setDoc,
} from "firebase/firestore";
import { toast } from "react-toastify";
// require('dotenv').config();

const userInfoContext = createContext();

export function useUserValue() {
  return useContext(userInfoContext);
}

export default function CustomUserInfoProvider({ children }) {
  const [userId, setUserId] = useState(null);
  const [cart, setCart] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [orderHistory, setOrderHistory] = useState(null);
  const auth = getAuth();
const apiKey = process.env.REACT_APP_API_KEY;
console.log(apiKey);



  useEffect(()=>{
    onStart();

  },[])

  // useEffect(()=>{
  //   console.log("Updated order Histroy:",orderHistory)
  // },[orderHistory])
  
  async function onStart(){
    const id=localStorage.getItem('ecommerceUser');
    if(id){
        const docRef=doc(db,"users",id);
        const docSnap= await getDoc(docRef);
        if(docSnap.exists()){
            setUserId(docSnap.id);
            setCart(docSnap.data().cart);
            let total=0;
          await docSnap.data().cart.map((item)=>{
             return total+= (item.price*item.qty)
          })
          total=Math.round(total *100) /100;
          setTotalPrice(total);
          let order=await docSnap.data().order;
          setOrderHistory(order);
        }else{
            localStorage.clear();
            console.log("No such documents!");
        }

    }
  };
    const handlePurchase = async () => {
        try {
            
    const obj = {
    totalPrice,
    cart: {...cart},
    purchasedOn: new Date().toLocaleString(),
  };

  let updatedOrderHistory;
  if(orderHistory==null || undefined){
    updatedOrderHistory=[obj];
  }else{

      updatedOrderHistory= [...orderHistory, obj];
  }

  setOrderHistory(updatedOrderHistory);
  setCart([]);
  setTotalPrice(0);

  const docRef = doc(db, "users", userId);

  await updateDoc(docRef, {
    order: arrayUnion(obj),
    cart: []
  });

  toast.success("User Purchase Successful");
  
  return true;
            
        } catch (error) {
            handleFirebaseError(error);
            return false

        }

};

  async function handelCreateUser(user) {
    const { email, password } = user;
    // console.log(user);

    try {
      const newUser = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      if (newUser) {
        // console.log("User signed up successfully!", newUser.user.uid);

        await setDoc(doc(db, "users", newUser.user.uid), {
          user,
          cart: [],
          order: null,
          createdAt: serverTimestamp(),
          updateAt: serverTimestamp(),
        });

        // console.log("addDocc:",addDocc);
        toast.success("User sucessfully signed-up");
      }
      // localStorage.setItem(`eshopping:firebase:authUser:${newUser.user.apiKey}:${newUser.user.email}`,JSON.stringify(newUser.user));
      return true;
    } catch (error) {
      const errorCode = error.code;
      handleFirebaseError(errorCode);
      //   console.log("Error occured while Signing up:", error , error.code);
      return false;
    }
  }



  async function handelCreateSession(user) {
    const { email, password } = user;
    try {
      const authicatedUser = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      if (authicatedUser) {
        setUserId(authicatedUser.user.uid);
        localStorage.setItem("ecommerceUser", authicatedUser.user.uid);
        toast.success("User Signed in Successfully");
      }
      return true;
      // zqIcSxzsgyZ029roweHbPUqstOx1
    } catch (error) {
      const errorCode = error.code;
      handleFirebaseError(errorCode);
      return false;
    }
  }

  function handleLogout() {
    setUserId(null);
    setCart([]);
    setTotalPrice(0);

    localStorage.clear();
    toast.success("User Signed out Successfully");
  }

 

  const handleRemoveFromCart= async (id)=>{
    let updatedCart;
    let itemIndex=cart.findIndex((item)=> item.id === id);
    if(itemIndex!==-1){
        if(cart[itemIndex].qty===1){
            setCart((prevCart)=>{
            updatedCart=[...prevCart];
            updatedCart.splice(itemIndex,1);
            return updatedCart;
        })
        }else{
            setCart((prevCart)=>{
                updatedCart=[...prevCart];
                updatedCart[itemIndex].qty-=1;
                return updatedCart;
            })
        }
        
        let amount=cart[itemIndex].price;

        setTotalPrice((prev)=> {
            let duplicateTotal=prev;
            duplicateTotal-=amount;
            return Number(duplicateTotal.toFixed(2));
        })
        const docRef = doc(db, "users", userId);
            await updateDoc(docRef, {
                cart:updatedCart
              });
        toast.success("Item Decreased SucessFully");
        return;
    }
    toast.error("Something Went wrong!!");

  };

const handleRemoveItem= async (id)=>{
    let updatedCart;
    let itemIndex=cart.findIndex((item)=> item.id === id);
    
    if(itemIndex!==-1){
        setCart((prevCart)=>{
            updatedCart=[...prevCart];
            updatedCart.splice(itemIndex,1);
            return updatedCart;
        })
        let amount=cart[itemIndex].price * cart[itemIndex].qty;

        setTotalPrice((prev)=> {
            let duplicateTotal=prev;
            duplicateTotal-=amount;
            return Number(duplicateTotal.toFixed(2));
        })

       const docRef=doc(db,"users",userId);
       await updateDoc(docRef,{
        cart:updatedCart
       });
        toast.success("Item Removed SucessFully");
        return;
    }
    toast.error("Something Went wrong!!");
    
};


  const handleAddToCart = async(addItem) => {
    let updatedCart;
    let itemIndex = cart.findIndex((item) => item.id === addItem.id);
    if (itemIndex === -1) {
        updatedCart=[addItem,...cart];
      setCart([...updatedCart]);
      

    } else {
      setCart((prevCart) => {
         updatedCart = [...prevCart];
        updatedCart[itemIndex] = {
          ...updatedCart[itemIndex],
          qty: updatedCart[itemIndex].qty + 1,
        };
        return updatedCart;
      });
    }
    await new Promise((resolve)=> setTimeout(resolve,1000));
    if(itemIndex===-1){
        toast.success("Product Added Successfully");
    }else{
        toast.success("Increased Product Count!");
    }
    setTotalPrice((prev) => Math.round((prev + Number(addItem.price)) * 100) / 100);
    const docRef=doc(db,"users",userId);
      await updateDoc(docRef,{
        cart:updatedCart
      });
    return true;
  };


    const handleFirebaseError = (code) => {
    switch (code) {
      // 🔹 Common / Signup Errors
      case "auth/invalid-email":
        toast.error("Please enter a valid email address");
        break;

      case "auth/email-already-in-use":
        toast.error("This email is already registered");
        break;

      case "auth/weak-password":
        toast.error("Password should be at least 6 characters");
        break;

      case "auth/missing-password":
        toast.error("Password cannot be empty");
        break;

      // 🔹 Signin Errors
      case "auth/user-not-found":
        toast.error("No account found with this email");
        break;

      case "auth/wrong-password":
        toast.error("Incorrect password");
        break;

      case "auth/invalid-credential":
        toast.error("Invalid email or password");
        break;

      case "auth/too-many-requests":
        toast.error("Too many attempts. Please try again later");
        break;

      // 🔹 Network / Generic
      case "auth/network-request-failed":
        toast.error("Network error. Check your internet connection");
        break;

      default:
        toast.error("Something went wrong. Please try again");
    }
  };

  return (
    <>
      <userInfoContext.Provider
        value={{
          handelCreateUser,
          handelCreateSession,
          userId,
          handleLogout,
          handlePurchase,
          cart,
          totalPrice,
          handleAddToCart,
          handleRemoveItem,
          handleRemoveFromCart,
          orderHistory,
          onStart
        }}
      >
        {children}
      </userInfoContext.Provider>
    </>
  );
}
