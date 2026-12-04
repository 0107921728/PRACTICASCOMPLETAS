import { useState } from "react";

function App() {
  const [numero, setNumero] = useState("");
  const [mensaje, setMensaje] = useState("Pienso un numero del 1 al 10");
  const [secreto] = useState(7);

  function probar() {
    if (numero == 7) {
      setMensaje("Si era el 7, ganaste");
    } else if (numero > 7) {
      setMensaje("Es mas chiquito");
    } else {
      setMensaje("Es mas grande");
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Adivina el numero</h1>
      <p>{mensaje}</p>

      <input
        type="number"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
      />
      <br />
      <br />
      <button onClick={probar}>Probar</button>
    </div>
  );
}

export default App;