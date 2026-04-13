
import styles from "./CartModal.module.css";
import { useUserValue } from "../../userInfoContext";
import CartItem from "../../components/cartItem/CartItem";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";


export default function CartModal(){
    const navigate=useNavigate();
    const{cart, totalPrice,  handlePurchase, onStart}=useUserValue();
        useEffect(()=>{
            onStart();
        })
        async function onHandlePurchase(){
            let redirect=await handlePurchase();
            if(redirect){
                setTimeout(()=> navigate('/orders'),1000);
            }
        }
    return<>
    <div className={styles.cartOuterContainer}>
        <div className={styles.totalBox}>
            <h3>Total price &#8377; {totalPrice}</h3>
            <button className={styles.purchaseBtn} onClick={onHandlePurchase}>Purchase</button>
        </div>

    <div className={styles.itemsOuterContainer}>
        {cart.length>0? cart.map((item,i)=><CartItem item={item} key={i}/>):<><h1>Empty Cart</h1></>}
        
    </div>

    </div>


    </>
}