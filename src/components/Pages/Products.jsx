import ProductCard from '../../ProductCard'
import Container from '../../Container'
import porche from '../../assets/porche.png'
import ferrari from '../../assets/ferrari.png'
import mercedes from '../../assets/Mercedes.png'

const Products = () => {

  let Product =[
 
    {

     id:1,
     productImage:porche,
     title:"Porsche Taycan",
     description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, distinctio."

    },

    {

     id:2,
     productImage:ferrari,
     title:"Ferrari F80",
     description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, distinctio."

    },

     {

     id:3,
     productImage:mercedes,
     title:"Mercedes-AMG GLA 45 S",
     description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, distinctio."

    }


  ]

  return (
    <>
      <Container>
        <div className="flex justify-around">

          {/* <ProductCard cardImage={porche} cardTitle={"Porsche Taycan"} cardDescription={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, distinctio." } /> */}

          {/* <ProductCard cardImage={ferrari} cardTitle={"Ferrari F80 "} cardDescription={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, distinctio." } />
           <ProductCard cardImage={mercedes} cardTitle={"Mercedes-AMG GLA 45 S"} cardDescription={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, distinctio." } /> */}

          {
            Product.map((item)=>(

                <ProductCard cardImage={item.productImage} cardTitle={item.title} cardDescription={item.description} key={item.id}  />

            ))
          }

        </div>
      </Container>
    </>
  )
}

export default Products

