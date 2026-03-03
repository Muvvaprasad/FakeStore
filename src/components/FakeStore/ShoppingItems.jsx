import axios from "axios";
import { useCallback, useContext, useEffect, useState } from "react";
import { SearchContext } from "./ShoppingIndex";

export function ShoppingItems({OnAddToCart}) {
    let context=useContext(SearchContext)
    const [items, setItems] = useState([{ id: 0, title: null, price: 0, category: null, image: null, description: null, rating: { rate: 0, count: 0 } }])
    const LoadItems= useCallback(()=>{
        if(context==='all')
        {
            axios.get(`https://fakestoreapi.com/products`)
            .then((res) => {
                setItems(res.data)
            })
        }
        else
        {
            axios.get(`https://fakestoreapi.com/products/category/${context}`)
            .then((res) => {
                setItems(res.data)
            })
        }
        
             
    })
    useEffect(() => {
        LoadItems()
    }, [context])

    function Add(product)
    {
        OnAddToCart(product)
    }

    return (
        <div className=" container-fluid d-flex flex-wrap overflow-auto" style={{height:'500px'}}>
            {
                items.map((item) =>
                    <div key={item.id} className="card m-2 p-3 col-12 col-sm-6 col-md-4" style={{width:'230px'}}>
                        <img src={item.image} className="card-img-top" style={{height:'130px'}} />
                        <div className=" card-header" style={{height:'110px'}}>
                            <h5 className="card-title">{item.title}</h5>
                        </div>
                        <div className="card-body">
                            <dl>
                                <dt>Price</dt>
                                <dd>{item.price.toLocaleString('en-in', { 'style': 'currency', 'currency': 'INR', 'maximumFractionDigits': 0 })}</dd>
                                <dt>Rating</dt>
                                <dd><span className=" badge bg-success">{item.rating.rate} <span className=" bi bi-star-fill"></span></span></dd>
                            </dl>
                        </div>
                        <div className=" card-footer">
                            <button onClick={()=>Add(item)} className=" btn btn-warning form-control">Add to Cart</button>
                        </div>
                    </div>
                )
            }
        </div>
    )
}