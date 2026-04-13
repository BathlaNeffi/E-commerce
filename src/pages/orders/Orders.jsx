import { useEffect } from "react";
import { useUserValue } from "../../userInfoContext"
import styles from "./Orders.module.css";

export default function Orders(){
    const {orderHistory,onStart}=useUserValue();
    useEffect(()=>{
        onStart()
    })
    // orderHistory.map((arr)=>arr.map((item)=>console.log(item.timestamp)))
    // orderHistory.map((arr)=>Object.values(arr).map((item)=> console.log(item)));
    console.log(orderHistory);
    
    return<>
    {orderHistory? 
     <div className={styles.ordersConatiner}> 
        <h1 style={{fontSize:"2.3rem", fontWeight:"800"}}>Your Orders</h1>
        <div>
            {[...orderHistory].reverse().map(((item,i)=>  
            <div key={i}>
                <h2 key={i}>Ordered On:- {item.purchasedOn }</h2>
                <table>
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total Price</th>
                </tr>
            </thead>
            <tbody>
                {Object.values(item.cart).map((prd)=>
                <tr key={prd.id}>
                    <td >{prd.title}</td>
                    <td>{prd.price}</td>
                    <td>{prd.qty}</td>
                    <td>{prd.qty*prd.price}</td>
                </tr>
                
                )}
                <tr >
                    <th className={styles.total}>&#8377; {item.totalPrice}</th>
                </tr>
                
            </tbody>
            </table>
            </div>    
                
                ))}


        </div>
    </div>:"EMPTY CART"
    }  

    </>
}