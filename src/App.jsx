// Import React hook for state management
import { useState } from "react";

// Import styles
import "./App.css";

/*
  Function f(x)
  This is the function given in your problem:
  f(x) = -12 - 21x + 18x^2 + 2.75x^3
*/
function f(x) {
  return -12 - 21 * x + 18 * x ** 2 + 2.75 * x ** 3;
}

/*
  Helper function to round any number to 9 decimal places.
  This is IMPORTANT to:
  - avoid floating-point noise
  - match textbook / handwritten results
*/
function round9(n) {
  return Number(n.toFixed(9));
}

function App() {
  /*
    State for lower limit xl (input)
  */
  const [xl, setXl] = useState("");

  /*
    State for upper limit xu (input)
  */
  const [xu, setXu] = useState("");

  /*
    State to store all iterations (rows of the table)
    Each element will represent ONE iteration
  */
  const [rows, setRows] = useState([]);

  /*
    State for error messages
  */
  const [error, setError] = useState("");

  /*
    Main function that executes the Bisection Method
    This runs when the user clicks "Calcular"
  */
  const calculate = () => {
    // Convert input strings into numbers and round them
    let lower = round9(Number(xl));
    let upper = round9(Number(xu));

    // Validate that inputs are valid numbers
    if (isNaN(lower) || isNaN(upper)) {
      setError("Ingresa valores numéricos válidos");
      return;
    }

    /*
      Paso 1 (from your notes):
      Verify that the root is inside the interval
      f(xl) * f(xu) must be < 0
    */
    if (round9(f(lower) * f(upper)) > 0) {
      setError("El intervalo no encierra la raíz");
      return;
    }

    // Clear any previous error
    setError("");

    // Temporary array to store iteration data
    const data = [];

    /*
      Perform up to 15 iterations
      (unless the root is found earlier)
    */
    for (let i = 1; i <= 15; i++) {
      /*
        Paso 2:
        Compute midpoint xr
      */
      const xr = round9((lower + upper) / 2);

      /*
        Evaluate the function at xl, xu and xr
      */
      const fxl = round9(f(lower));
      const fxu = round9(f(upper));
      const fxr = round9(f(xr));

      /*
        Store current iteration in the table
      */
      data.push({
        i,          // iteration number
        xl: lower,  // lower limit
        xu: upper,  // upper limit
        xr,         // midpoint
        fxl,        // f(xl)
        fxu,        // f(xu)
        fxr,        // f(xr)
      });

      /*
        Paso 3:
        Check if root was found exactly
      */
      if (fxl * fxr === 0) {
        break;
      }

      /*
        Decide which subinterval to keep
        - If f(xl) * f(xr) < 0 → root is on the left
        - Else → root is on the right
      */
      if (fxl * fxr < 0) {
        upper = xr;
      } else {
        lower = xr;
      }
    }

    /*
      Save all iterations to state
      This triggers the table to render
    */
    setRows(data);
  };

  // JSX: what gets rendered on screen
  return (
    <div className="container">
      <div className="card">
        <h1>Método de Bisección</h1>

        {/* Input section */}
        <div className="inputs">
          <input
            type="number"
            placeholder="Límite inferior (xl)"
            value={xl}
            onChange={(e) => setXl(e.target.value)}
          />

          <input
            type="number"
            placeholder="Límite superior (xu)"
            value={xu}
            onChange={(e) => setXu(e.target.value)}
          />
        </div>

        {/* Button to start calculation */}
        <button onClick={calculate}>Calcular</button>

        {/* Error message (if any) */}
        {error && <p className="error">{error}</p>}

        {/* Table appears only after calculation */}
        {rows.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>i</th>
                <th>xl</th>
                <th>xu</th>
                <th>xr</th>
                <th>f(xl)</th>
                <th>f(xu)</th>
                <th>f(xr)</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((r) => (
                <tr key={r.i}>
                  <td>{r.i}</td>
                  <td>{r.xl.toFixed(9)}</td>
                  <td>{r.xu.toFixed(9)}</td>
                  <td>{r.xr.toFixed(9)}</td>
                  <td>{r.fxl.toFixed(9)}</td>
                  <td>{r.fxu.toFixed(9)}</td>
                  <td>{r.fxr.toFixed(9)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;
