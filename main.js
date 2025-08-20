const { useState } = React;

function CarCard({ brand, model, onDelete }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "5px" }}>
      <h3>{brand}</h3>
      <p>Model: {model}</p>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

function CarDirectory() {
  const [cars, setCars] = useState([]);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");

  const addCar = () => {
    if (brand && model) {
      setCars([...cars, { brand, model }]);
      setBrand("");
      setModel("");
    }
  };

  const deleteCar = (index) => {
    const newCars = [...cars];
    newCars.splice(index, 1);
    setCars(newCars);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Car Directory</h1>
      <input
        type="text"
        placeholder="Brand"
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
      />
      <input
        type="text"
        placeholder="Model"
        value={model}
        onChange={(e) => setModel(e.target.value)}
      />
      <button onClick={addCar}>Add Car</button>

      <div>
        {cars.map((c, i) => (
          <CarCard
            key={i}
            brand={c.brand}
            model={c.model}
            onDelete={() => deleteCar(i)}
          />
        ))}
      </div>
    </div>
  );
}

// Render React App
ReactDOM.createRoot(document.getElementById("root")).render(<CarDirectory />);
