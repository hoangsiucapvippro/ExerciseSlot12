import data from "./data/data";
import AnimalCard from "./components/AnimalCard";

function App() {

  return (

    <div>

      <h1>Animals</h1>

      {
        animals.map((animal,index)=>

          <AnimalCard

            key={index}

            name={animal.name}

            scientificName={animal.scientificName}

            size={animal.size}

            diet={animal.diet}

            additional={animal.additional}

          />

        )
      }

    </div>

  );

}

export default App;