import { useEffect, useState } from "react";
import { Card2 } from "../assets/Components/Card2.jsx";

const Mapas = () => {
  

  const [mapInfo, setMapInfo] = useState([])

  const fetchMap = async () => {

    try {
      const response = await fetch("https://valorant-api.com/v1/maps")
      if (response.ok) {
        const information = await response.json()
        setMapInfo(information.data)
      } else {
        alert("no se puedo encontrar los mapas", response.statusText)
      }

    } catch (error) {
      alert("paso algo", error)
    }
  }

  useEffect(() => {
    fetchMap()
  },[])

  return (
    <>
      
      <div className="row aling-items-center"></div>
      <div className="col d-flex justify-content-center text-center"></div>
      <h2 className="title">Valorant Gallery Maps</h2>

      <div className="row"> {mapInfo.map((mapInfo, index) => {
        return (
          <div className="col d-flex justify-content-center" key={index}>
            <Card2 item={mapInfo}/>
          </div>
          
        )
      })}</div>
      
      


    </>
  );
};

export default Mapas;
