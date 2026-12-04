import React from 'react'
import Products from './Products'

const App = () => {
  // let obj = {name: "Eyeshadow", price: "10$"};
  let product1 = {name: "Primer", price: "19$"};
  let product2 = {name: "Foundation", price: "22$"};
  let product3 = {name: "Eyeliner", price: "10$"};
  let product4 = {name: "Blush", price: "16$"};
  let product5 = {name: "Lipstick", price: "19.99$"};
  return (
    <div>
      <Products name = {product1.name} price = {product1.price}/>
      <hr />
      <Products name = {product2.name} price = {product2.price}/>
      <hr />
      <Products name = {product3.name} price = {product3.price}/>
      <hr />
      <Products name = {product4.name} price = {product4.price}/>
      <hr />
      <Products name = {product5.name} price = {product5.price}/>
      <hr />



      {/* <Products {...obj}/>
      <hr />

      <Products name = 'Eyeshadow' price = '19$'/>
      <hr />

      <Products name = 'Blush' price = '14.99$'/>
      <hr />

      <Products name = 'Foundation' price = '$'/>
      <hr />

      <Products name = 'Primer' price = '$'/>
      <hr /> */}

      
    </div>
  )
}

export default App
