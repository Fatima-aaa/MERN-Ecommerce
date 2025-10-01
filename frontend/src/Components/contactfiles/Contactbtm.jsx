import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Container from 'react-bootstrap/Container';
import "../../assets/contactbtm.css";

function Contactbtm() {

    const mapRef = useRef(null); 

    useEffect(() => {
      
        if (!mapRef.current) {
        
        mapRef.current = L.map("map").setView([37.7749, -122.4194], 13); 
  
        
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(mapRef.current);
  
        
        L.marker([37.7749, -122.4194]).addTo(mapRef.current)
          .bindPopup("Hello, San Francisco!")
          .openPopup();
        }
         return () => {
        if (mapRef.current) {
          mapRef.current.remove();
          mapRef.current = null;
        }
        };
        }, []);

  return (
    <>
    <Container>
        <div className='contactbtm'>
            <div id="map" style={{ height: "500px", width: "100%" }}></div>;
        </div>
    </Container>
    </>
  )
}

export default Contactbtm