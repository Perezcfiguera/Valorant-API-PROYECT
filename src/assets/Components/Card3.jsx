import PropTypes from "prop-types"
export const Card3= ({item}) => {

  return (
    <div className="card mb-5 shadow border border-none" style={{ width: "18rem" }}>
      <img src={item?.displayIcon} className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">{item?.displayName}</h5>

      
        <p> {item?.description}</p>
        
      </div>
    </div>
  );
};

Card3.propTypes = {
  item: PropTypes.object
};