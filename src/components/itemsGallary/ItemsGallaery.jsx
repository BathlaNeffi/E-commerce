import React, { useEffect, useState } from 'react'
import { SyncLoader } from "react-spinners";
import styles from "./itemsGallery.module.css"
import ItemCard from '../ItemCard/ItemCard';
import Search from '../SearchInput/Search';


function ItemsGallaery() {

    const [loading, setLoading] = useState(true);
    const [jsonData, setJsonData] = useState([]);
    const [priceRange, setPriceRange] = useState(99);
    const [search, setSearch] = useState("");
    const [cateagory, setCatagory] = useState([]);

    const override = {
        display: "block", margin: "0 auto",
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 2,
    };

    useEffect(() => {
        fetchProducts();
    }, [])

    async function fetchProducts() {
        try {
            const response = await fetch('https://dummyjson.com/products')
            const json = await response.json();
            setJsonData(json.products);
            setLoading(false);
            // let newData=json.products;


            // console.log(newData);
            
            // let arr=newData.map((item)=>(item.category));
            // console.log(arr);


            
            // setTimeout(()=>{console.log(jsonData)},3000)

        } catch (error) {
            console.log(error);
        }
    }

    function updateValue(e) {
        setPriceRange(e.target.value);
        return;
      }

      function checkBoxValue(cate){
        // console.log(cateagory);
            const ind=cateagory.findIndex((item)=>item===cate)
            if(ind===-1){
                setCatagory([cate,...cateagory]);
            }else{
                cateagory.splice(ind,1);
                setCatagory([...cateagory]);

            }
      }

    return (
        <>
        <Search setSearch={setSearch}/>
        <div className={styles.itemsContainer}>
            <aside className={styles.filterBox}>
                <h2>Filter</h2>
                <span className={styles.priceRangeValue}>Value: {priceRange}</span>
                <input type="range" value={priceRange}  min="0" step="0.1"  max="3000" onChange={(e)=>{updateValue(e)}} />
                <h2>Catagory</h2>
                <div>
                <input type="checkbox" name="beauty" id="beauty" value="beauty" onChange={(e)=>{checkBoxValue(e.target.value)}}/>
                <label id="mens">Beauty</label>
                </div>
                <div>
                <input type="checkbox" name="" id="fragrances"  value="fragrances" onChange={(e)=>{checkBoxValue(e.target.value)}}/>
                <label id="women">Fragrances</label>
                </div>
                <div>
                <input type="checkbox" name="" id="furniture" value="furniture" onChange={(e)=>{checkBoxValue(e.target.value)}} />
                <label id="jewelery">Furniture</label>
                </div>
                <div>
                <input type="checkbox" name="" id="groceries"  value="groceries" onChange={(e)=>{checkBoxValue(e.target.value)}}/>
                <label id="Electronics">Groceries</label>
                </div>
            </aside>
            <div className={`${loading ? styles.loaderOverlay : undefined} ${styles.itemsWrapper}`}>
                {loading ?
                    <SyncLoader
                        color={"#b571f4"}
                        loading={loading}
                        size={50}
                        cssOverride={override}
                    /> :

                    jsonData.filter((prd)=>{return search.toLocaleLowerCase() === ""? prd:prd.title.toLocaleLowerCase().includes(search)})
                    .filter((priceBag)=>{return (priceBag.price<=priceRange)})
                    .filter((cate)=>{return(cateagory.length===0?true:cateagory.includes(cate.category.toLowerCase()))})
                    .map((item)=><ItemCard  item={item} key={item.id} /> )
                }
            </div>
        </div>



            {/* <div>ItemsGallaery</div> */}
        </>
    )
}

export default ItemsGallaery