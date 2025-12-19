import PropTypes from "prop-types"
export const Card2= ({item}) => {

  return (
    <div className="card mb-5 shadow border border-none" style={{ width: "18rem" }}>
      <img src={item?.displayIcon} className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">{item?.displayName}</h5>

      
        <p>Coordenadas: {item?.coordinates}</p>
       
      </div>
    </div>
  );
};

Card2.propTypes = {
  item: PropTypes.object
};