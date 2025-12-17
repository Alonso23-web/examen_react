import React from 'react'
import {useState,useEffect} from 'react';

const Alonso = () => {
  const[personajes,setpersonajes]=useState([]);
   const obtenerpersonajes= async ()=>{
   const api = await fetch ("https://last-airbender-api.fly.dev/api/v1/characters");
   const datos =await api.json();
  setpersonajes(datos.slice(0, 6));

   }

   useEffect(()=>{
    obtenerpersonajes();
   },[])
  
    const personajeshtml = personajes.map((personaje) => {
    return (
      <div className="col" key={personaje.id}>
        <div className="card h-100 border border-warning border-3" style={{ width: "18rem" }}>
          <img src={personaje.photoUrl} className="card-img-top h-50" alt={personaje.name || "imagen"} />
          <div className="card-body d-flex flex-column">
            <p className="card-title">Nombre: {personaje.name}</p>
            <p className="card-text">Raza: {Array.isArray(personaje.allies) ? personaje.allies.join(', ') : personaje.allies}</p>
            <p className="card-text">Enemigos: {Array.isArray(personaje.enemies) ? personaje.enemies.join(', ') : personaje.enemies}</p>
            <p className="card-text">Afiliacion: {personaje.affiliation}</p>
            <button className='btn btn-primary mt-auto'>ver mas</button>
          </div>
        </div>
      </div>
    )
   })
  
  
    return (
    <div>
        <img src="https://i0.wp.com/jasonsmovieblog.com/wp-content/uploads/2022/12/TDyLzgA.jpg" alt="Dragon Ball Banner" className="w-100" />
        <h1 className="position-absolute top-50 start-50 translate-middle text-white fw-bold" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.8)'}}>Bienvenido a la web de personajes Avatar</h1>
      <div className="container mt-2" style={{backgroundColor:"rgb(27, 250, 231)", minHeight:"00vh"}}>
      <h1 className="text-center">Personajes Avatar</h1>
      <div className="row row-cols-1 row-cols-md-3 g-2">
      {personajeshtml}
    </div>
  
    </div>
    </div>
  )
}

export default Alonso
