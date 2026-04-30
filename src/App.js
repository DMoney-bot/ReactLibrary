import "./index.css";
import React, { useEffect, useState } from "react";
import Nav from "./Components/Nav";
import Landing from "./Components/Landing";
import Highlights from "./Components/Highlights";
import Featured from "./Components/Featured";
import Discounted from "./Components/Discounted";
import Explore from "./Components/Explore";
import Footer from "./Components/Footer";
import { BrowserRouter as Router, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Books from "./pages/Books";
import { books } from "./data";
import BookInfo from "./pages/BookInfo";
import { Switch } from "react-router-dom";
import Cart from "./pages/Cart";
import { useLocation } from "react-router-dom";

function App() {
  const [cart, setCart] = useState([]);

  function changeQuantity(book, quantity) {
    setCart(cart.map(item => {
      if (item.id === book.id){
        return {
          ...item,
          quantity: +quantity,
        }
      }
      else {
        return item
      }
    }))
  }

  function addToCart(book) {
    const dupeItem = cart.find(item => +item.id === +book.id)
    if (dupeItem){
      setCart(cart.map(item => {
        if (item.id === dupeItem.id){
          return {
            ...item,
            quantity: item.quantity + 1
          }
        }
        else {
          return item
        }
      }))
    }
    else {
      setCart([...cart, {...book, quantity: 1}])
    }
  }

  function removeItem(item) {
    setCart(cart.filter(book => book.id !== item.id))
    }
  
  function numberOfItems() {
    let counter = 0;
    cart.forEach((item) => {
      counter += item.quantity
    })
    return counter;
  }

    useEffect(() => {
    console.log(cart)
  })


  return (
    //<Router>
      <div className="App">
        <Nav numberOfItems={numberOfItems()} />
        <Switch>
          <Route path="/books/:id" component={() => <BookInfo books={books} addToCart={addToCart} cart={cart} />} />
          <Route path="/books" component={() => <Books books={books} />} />
          <Route exact path="/" component={Home} />
          <Route path="/cart" render={() => <Cart books={books} cart={cart} changeQuantity={changeQuantity} removeItem={removeItem} />} />
        </Switch>
        <Footer />
      </div>
    //</Router>
  );
}

export default App;
