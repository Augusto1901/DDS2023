import React from 'react';
import { Link } from 'react-router-dom';
import imagenFutbol from '../images/cancha.jpg';

function Inicio() {
  return (
    <div className="mt-4 p-5 rounded" style={{ backgroundColor: "lightgreen" }}>
      <h1>Fútbol 2023</h1>
      <img src={imagenFutbol} alt="Imagen de fútbol" style={{ width: "200px", float: "right", marginTop: "-90px", marginRight: "60px", borderRadius: "10px" }} />

      <p>Este ejemplo está desarrollado con las siguientes tecnologías:</p>
      <p>
        Backend: NodeJs, Express , WebApiRest, Swagger, Sequelize, Sqlite
        múltiples capas en Javascript/Typescript.
      </p>
      <p>
        Frontend: Single Page Application, HTML, CSS, Bootstrap, NodeJs,
        Javascript y React.
      </p>
      <Link to="/jugadores" className="btn btn-lg btn-primary" style={{margin:"3px"}}>
          <i className="fa fa-search"> </i>  Ver Jugadores
      </Link>
      <Link to="/equipos" className="btn btn-lg btn-primary" style={{margin:"3px" }}>
          <i className="fa fa-search"> </i>  Ver Equipos
      </Link>
      <Link to="/presidentes" className="btn btn-lg btn-primary" style={{margin:"3px" }}>
          <i className="fa fa-search"> </i>  Ver Presidentes
      </Link> 
      <Link to="/estadios" className="btn btn-lg btn-primary" style={{margin:"3px" }}>
          <i className="fa fa-search"> </i>  Ver Estadios
      </Link>

    </div>
  );
}

export { Inicio };
