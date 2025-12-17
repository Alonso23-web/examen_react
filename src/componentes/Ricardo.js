import React from 'react'

const Ricardo = () => {
  return (
    <div>
        <img src="https://m.media-amazon.com/images/S/aplus-media-library-service-media/e3b8251e-a63b-4877-b4b9-5138a23bfda6.__CR0,0,970,300_PT0_SX970_V1___.jpg" alt="" className="w-100" />
        <h1 className="position-absolute top-50 start-50 translate-middle text-white fw-bold" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.8)'}}>Bienvenido a la web de personajes Avatar</h1>
       <div className="d-flex justify-content-center mt-4" style={{gap: "50px"}}>
    <div className="card border-primary mb-3 " style={{maxWidth: "18rem"}}>
  <div className="card-header">Mision</div>
  <div className="card-body text-primary">
    <h5 className="card-title">Nuestra Mision</h5>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
  </div>
</div>

 <div className="card border-success mb-3" style={{ width: "18rem" }}>
      <div className="card-header">Visión</div>
      <div className="card-body text-success">
        <h5 className="card-title">Nuestra visión</h5>
        <p className="card-text">
          Texto de visión aquí. Hacia dónde quieren llegar.
        </p>
      </div>
    </div>

    <div className="card border-warning mb-3" style={{ width: "18rem" }}>
      <div className="card-header">Propósito</div>
      <div className="card-body text-warning">
        <h5 className="card-title">Nuestro propósito</h5>
        <p className="card-text">
          Texto del propósito aquí. La razón de ser de la organización.
        </p>
      </div>
    </div>
    </div>
    </div>
  )
}

export default Ricardo
