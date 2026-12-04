import React from 'react'

const Products = (props) => {
    console.log(props)
  return (
    <div>
      image
      {/* js expression */}
      <h3>{props.name}</h3>

      <p>Price: {props.price}</p>
      
      <p>Description: Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum molestiae incidunt magni voluptate adipisci officiis quidem. Earum natus fugit voluptatem praesentium odit eius magnam ducimus sequi eveniet quasi! Error, quos.</p>
    </div>
  )
}

export default Products
