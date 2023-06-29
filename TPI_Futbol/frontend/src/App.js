import './App.css';
import React from 'react'; 
import { Navigate, Route, Routes, BrowserRouter } from "react-router-dom"; 
import Menu from './components/Menu';
import { Footer } from './components/Footer';
import { Inicio } from "./components/Inicio";
import { Jugadores } from './components/jugadores/Jugadores';
import { Estadios } from "./components/estadios/Estadios";
import { Equipos } from './components/equipos/Equipos';
import ModalDialog from './components/ModalDialog';
import { Presidentes } from './components/presidentes/Presidentes';


function App() {
    return (
        <>
        <BrowserRouter>
        <ModalDialog/>
        <Menu/>
        <div className="divBody">
            <Routes >
                <Route path="/inicio" element={<Inicio/>}/>
                <Route path="/jugadores" element={<Jugadores/>}/>
                <Route path='/equipos' element={<Equipos/>}/>
                <Route path="/presidentes" element={<Presidentes/>}/>
                <Route path="/estadios" element={ <Estadios />} /> 
                
                <Route path="*" element={<Navigate to="/inicio" replace /> }
                />
            </Routes>
        </div>
        <Footer/>
        </BrowserRouter>
        </>
    );
}

export default App;
