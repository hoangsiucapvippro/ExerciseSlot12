import PropTypes from "prop-types";

export default function AnimalCard({
  name,
  scientificName,
  size,
  diet,
  additional
}) {

  function showAdditionalData(data){
    const alertInformation =
      Object.entries(data)
        .map(item => item.join(": "))
        .join("\n");

    alert(alertInformation);
  }

  return (
    <div className="card">

      <h2>{name}</h2>

      <h4><i>{scientificName}</i></h4>

      <p>Size: {size} kg</p>

      <p>Diet: {diet.join(", ")}</p>

      <button
        onClick={() => showAdditionalData(additional)}
      >
        More Info
      </button>

    </div>
  );
}