import { useState } from "react";

export default function ExplicacionUno() {

  // Estado del contador
  const [count, setCount] = useState(0);

  // Estado del formulario
  const [nombre, setNombre] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Hola ${nombre}`);
  };

  return (
    <div className="container">
      
      <header className="header">
        <h1 className="header-title">Mi Página Web</h1>
        <nav className="nav">
          <a href="#" className="nav-link">Inicio</a>
          <a href="#" className="nav-link">Acerca</a>
          <a href="#" className="nav-link">Contacto</a>
        </nav>
      </header>

      <main className="main">

        {/* SECCIÓN 1 */}
        <section className="section">
          <h2 className="section-title">Bienvenido</h2>
          <p>Ejercicio con estructura HTML en React</p>
        </section>

        {/* SECCIÓN 2 */}
        <section className="section">
          <h2 className="section-title">Contador</h2>
          
          <button 
            className="button"
            onClick={() => setCount(count + 1)}
          >
            Clicks: {count}
          </button>
        </section>

        {/* SECCIÓN 3: FORMULARIO */}
        <section className="section">
          <h2 className="section-title">Formulario</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Escribe tu nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              style={{
                padding: "0.5rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
                marginRight: "10px"
              }}
            />

            <button className="button" type="submit">
              Saludar
            </button>
          </form>

          {/* Mostrar en tiempo real */}
          <p style={{ marginTop: "10px" }}>
            Nombre: {nombre}
          </p>
        </section>

      </main>

      <footer className="footer">
        <p>© 2026</p>
      </footer>

    </div>
  );
}