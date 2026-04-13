
import styles from "./ItemCard.module.css";
import { useUserValue } from "../../userInfoContext";
import { useState } from "react";

export default function ItemCard({item}){

    const {id,title,price,description,category,thumbnail}=item;
    const [adding,setAdding]=useState(false);
    const{handleAddToCart}=useUserValue();


    function addToCart(){
        const item={
            id,title,price,description,category,thumbnail,qty:1
        }
        setAdding(true);
        let resposeOfAddToCart=handleAddToCart(item);
        resposeOfAddToCart.then((result)=>{
              console.log("Responseof Add To cart",result)
            setAdding(false);
        })
       
    }

    
    return<>
    <div className={styles.containerItem}>
        <div className={styles.imgWrapper}>
            <img src={thumbnail} alt="item" />
        </div>
        <span className={styles.title}>{title.substring(0,20)}...</span>
        <p className={styles.para}>	&#8377; {price} </p>
        <>
        {adding?<button className={styles.btn2} disabled>Adding..</button>:
        <button className={styles.btn1} onClick={addToCart}>Add To Cart</button>
        }
        
        </>
    </div>
    </>
}