import React from 'react'

const Hernandez = () => {
  return (
    <div>
        <img src="https://patrickgblog.wordpress.com/wp-content/uploads/2011/09/avatar-banner.jpg" alt="" className="w-100" />
        <h1 className="position-absolute top-50 start-50 translate-middle text-white fw-bold" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.8)'}}>Bienvenido a la web de personajes Avatar</h1>
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2 className="text-center mb-4">Formulario de Contacto</h2>
          <form>
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
              <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
              <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
            </div>
            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
              <input type="password" className="form-control" id="exampleInputPassword1"/>
            </div>
            <div className="mb-3 form-check">
              <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
              <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
            </div>
            <button type="submit" className="btn btn-primary w-100">Submit</button>
          </form>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Hernandez
