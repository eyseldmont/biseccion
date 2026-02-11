// Importa el hook useState de React para manejar estados
import { useState } from "react";

// Importa los estilos CSS del componente
import "./App.css";

/*
  Definición de la función f(x) dada en el problema:
  f(x) = -12 - 21x + 18x^2 + 2.75x^3
*/
function f(x) {
  return -12 - 21 * x + 18 * x ** 2 - 2.75 * x ** 3;
}

/*
  Función auxiliar para redondear cualquier número
  a exactamente 9 decimales.
  Se usa para evitar errores de punto flotante
  y coincidir con los cálculos teóricos.
*/
function round9(n) {
  return Number(n.toFixed(9));
}

function App() {
  /*
    Estado para el límite inferior (xl)
    Se guarda como string porque viene de un input
  */
  const [xl, setXl] = useState("");

  /*
    Estado para el límite superior (xu)
  */
  const [xu, setXu] = useState("");

  /*
    Estado que almacenará todas las iteraciones
    Cada elemento del arreglo será una fila de la tabla
  */
  const [rows, setRows] = useState([]);

  /*
    Estado para mostrar mensajes de error
  */
  const [error, setError] = useState("");

  /*
    Función principal que ejecuta el método de bisección
    Se llama al hacer clic en el botón "Calcular"
  */
  const calculate = () => {
    // Convierte los valores ingresados a números y los redondea
    let lower = round9(Number(xl));
    let upper = round9(Number(xu));

    // Verifica que los valores ingresados sean números válidos
    if (isNaN(lower) || isNaN(upper)) {
      setError("Ingresa valores numéricos válidos");
      return;
    }

    /*
      Paso 1:
      Verificar que el intervalo encierre la raíz
      f(xl) * f(xu) debe ser menor que 0
    */
    if (round9(f(lower) * f(upper)) > 0) {
      setError("El intervalo no encierra la raíz");
      return;
    }

    // Limpia cualquier error previo
    setError("");

    // Arreglo temporal para guardar los datos de cada iteración
    const data = [];

    /*
      Se realizan máximo 15 iteraciones
      El ciclo se detiene antes si se encuentra la raíz exacta
    */
    for (let i = 1; i <= 15; i++) {
      /*
        Paso 2:
        Calcular el punto medio xr
      */
      const xr = round9((lower + upper) / 2);

      /*
        Paso 3:
        Evaluar la función en xl, xu y xr
      */
      const fxl = round9(f(lower));
      const fxu = round9(f(upper));
      const fxr = round9(f(xr));

      /*
        Guardar los valores de esta iteración
        para mostrarlos posteriormente en la tabla
      */
      data.push({
        i,          // número de iteración
        xl: lower,  // límite inferior
        xu: upper,  // límite superior
        xr,         // punto medio
        fxl,        // f(xl)
        fxu,        // f(xu)
        fxr,        // f(xr)
      });

      /*
        Paso 4:
        Verificar si se encontró la raíz exacta
      */
      if (fxl * fxr === 0) {
        break;
      }

      /*
        Paso 5:
        Determinar el nuevo intervalo
        - Si f(xl) * f(xr) < 0, la raíz está a la izquierda
        - En caso contrario, está a la derecha
      */
      if (fxl * fxr < 0) {
        upper = xr;
      } else {
        lower = xr;
      }
    }

    /*
      Se guarda el arreglo de iteraciones en el estado
      Esto provoca que la tabla se renderice
    */
    setRows(data);
  };

  /*
    Función para exportar los resultados a un archivo CSV
    que puede abrirse directamente en Excel
  */
  const exportToExcel = () => {
    if (rows.length === 0) return;

    // Encabezados de las columnas
    const headers = ["i", "xl", "xu", "xr", "f(xl)", "f(xu)", "f(xr)"];

    // Construcción del contenido CSV
    const csvContent = [
      headers.join(","),
      ...rows.map((r) =>
        [
          r.i,
          r.xl.toFixed(9),
          r.xu.toFixed(9),
          r.xr.toFixed(9),
          r.fxl.toFixed(9),
          r.fxu.toFixed(9),
          r.fxr.toFixed(9),
        ].join(",")
      ),
    ].join("\n");

    // Se crea el archivo descargable
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    // Se crea un enlace temporal y se fuerza la descarga
    const link = document.createElement("a");
    link.href = url;
    link.download = "metodo_biseccion.csv";
    link.click();

    // Se libera la memoria usada
    URL.revokeObjectURL(url);
  };

  // Renderizado del componente
  return (
    <div className="container">
      <div className="card">
        <h1>Método de Bisección</h1>

        {/* Entradas de datos */}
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

        {/* Botón para ejecutar el cálculo */}
        <button onClick={calculate}>Calcular</button>

        {/* Mensaje de error */}
        {error && <p className="error">{error}</p>}

        {/* Tabla de resultados */}
        {rows.length > 0 && (
          <>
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

            {/* Botón para exportar a Excel */}
            <button onClick={exportToExcel}>
              Exportar a Excel
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
