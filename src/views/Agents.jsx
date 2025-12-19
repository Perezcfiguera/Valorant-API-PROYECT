import { useEffect, useState } from "react";
import { Card3 } from "../assets/Components/Card3.jsx";

const Agents = () => {
  

  const [agents ,setAgents] = useState([])

  const fetchAgents = async () => {

    try {
      const response = await fetch("https://valorant-api.com/v1/agents")
      if (response.ok) {
        const information = await response.json()
        setAgents(information.data)
      } else {
        alert("no se puedo encontrar los mapas", response.statusText)
      }

    } catch (error) {
      alert("paso algo", error)
    }
  }

  useEffect(() => {
    fetchAgents()
  },[])

  return (
    <>
      
      <div className="row aling-items-center"></div>
      <div className="col d-flex justify-content-center text-center"></div>
      <h2 className="title">Valorant Gallery Agents</h2>

      <div className="row"> {agents.map((agents, index) => {
        return (
          <div className="col d-flex justify-content-center" key={index}>
            <Card3 item={agents}/>
          </div>
          
        )
      })}</div>
      
      


    </>
  );
};

export default Agents;
