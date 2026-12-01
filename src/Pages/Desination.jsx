import React, { useState } from 'react'
import destinationData from '../assets/Data.json'
import { Link } from 'react-router-dom'

function Destinations() {

  const [destinations, setDestinations] = useState(
    destinationData.destinations
  )

  return (
    <>
       

      <div style={{marginTop:"100px"}} className="container py-5">

        <div className="text-center mb-5">
          <h1 className="fw-bold display-5">
            Explore Destinations
          </h1>
          <p className="text-secondary">
            Discover beautiful places around the world
          </p>
        </div>

        <div className="row g-4">

          {destinations.map(item => (

            <div className="col-lg-4 col-md-6" key={item.id}>

              <div className="card border-0 shadow-sm h-100">

                <img
                  src={item.image}
                  className="card-img-top"
                  alt={item.name}
                  style={{ height: '240px', objectFit: 'cover' }}
                />

                <div className="card-body">

                  <span className="badge bg-success mb-2">
                    {item.category}
                  </span>

                  <h4 className="fw-bold">{item.name}</h4>

                  <p className="text-secondary">
                    <i className="bi bi-geo-alt-fill"></i>
                    {' '}{item.location}
                  </p>

                  <p className="text-secondary">
                    {item.description}
                  </p>

                  <div className="d-flex justify-content-between align-items-center">

                    <h5 className="text-primary fw-bold">
                      ₹{item.price.toLocaleString('en-IN')}
                    </h5>

                    <Link
                      to="/my-booking"
                      state={{ destination: item }}
                      className="btn btn-outline-primary"
                    >
                      Book
                    </Link>

                  </div>

                </div>
              </div>

            </div>

          ))}

        </div>
      </div>

       
    </>
  )
}

export default Destinations

 
