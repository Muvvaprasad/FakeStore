import { createContext, useState } from "react";
import { ShoppingCategories } from "./ShoppingCategories";
import { ShoppingItems } from "./ShoppingItems";

export const SearchContext = createContext(null)
export function ShoppingIndex() {
    const [categoryName, setCategoryName] = useState('')
    const [category, setCategory] = useState('all')
    const [cartItems, setCartItems] = useState([])
    const cartCount = cartItems.length;

    function handleInput(e) {
        setCategoryName(e.target.value)
    }
    function handleSearch() {
        setCategory(categoryName)
    }

    function handleCart(product) {
       // alert(`${product.title} Added to cart`)
        setCartItems(prev => [...prev, product])
    }
    return (
        <div className=" container-fluid">
            <header className=" ">
                <div className=" d-flex justify-content-between p-4 bg-secondary-subtle">
                    <div>
                        <span className=" h3 fw-bold mx-2">Fake<span className=" text-warning">Store</span></span>
                    </div>
                    <div className=" w-50  wd-sm-25 mx-1">
                        <div className=" input-group">
                            <input onChange={handleInput} type="text" placeholder="Search" className=" form-control" />
                            <button onClick={handleSearch} className=" btn btn-warning bi bi-search text-dark"></button>
                        </div>
                    </div>
                    <div>
                        <button className="btn btn-warning bi bi-cart position-relative"  data-bs-toggle="offcanvas" data-bs-target="#offcanvasWithBothOptions" aria-controls="offcanvasWithBothOptions">
                            <span className="position-absolute badge rounded rounded-circle bg-success text-white">{cartCount}</span>
                        </button>


                        <div className="offcanvas offcanvas-end w-50 w-sm-25" data-bs-scroll="true" tabIndex="-1" id="offcanvasWithBothOptions" aria-labelledby="offcanvasWithBothOptionsLabel">
                            <div className="offcanvas-header">
                                <h5 className="offcanvas-title" id="offcanvasWithBothOptionsLabel">Your Cart Items</h5>
                                <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                            </div>
                            <div className="offcanvas-body">
                                <table className="table table-hover">
                                    <thead>
                                        <tr className=" mx-4">
                                            <th>Title</th>
                                            <th>Preview</th>
                                            <th>Price</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            cartItems.map((item)=>
                                                <tr>
                                                    <td>{item.title}</td>
                                                    <td><img src={item.image} width={30} /></td>
                                                    <td>{item.price.toLocaleString('en-in', { 'style': 'currency', 'currency': 'INR', 'maximumFractionDigits': 0 })}</td>
                                                </tr>
                                            )
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            <section>
                <div className="row mt-3">
                    <div className=" col-2">
                        <SearchContext value={{category,setCategory}}>
                            <ShoppingCategories />
                        </SearchContext>
                    </div>
                    <div className="col-10">
                        <SearchContext.Provider value={category}>
                            <ShoppingItems OnAddToCart={handleCart} />
                        </SearchContext.Provider>
                    </div>
                </div>
            </section>
        </div>
    )
}