import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [estudiantes, setEstudiantes] = useState([]);
  
  // 1. ESTADO PARA EL FORMULARIO
  // Creamos variables para guardar lo que el usuario escribe
  const [nombre, setNombre] = useState("");
  const [carrera, setCarrera] = useState("");

  // Función para cargar estudiantes (la usaremos al iniciar y al guardar uno nuevo)
  const cargarEstudiantes = () => {
    fetch('http://localhost:8080/estudiantes')
      .then(response => response.json())
      .then(data => setEstudiantes(data));
  };

  // Cargar al inicio
  useEffect(() => {
    cargarEstudiantes();
  }, []);

  // 2. FUNCIÓN PARA ENVIAR EL FORMULARIO (POST)
  const manejarEnvio = (e) => {
    e.preventDefault();
    const nuevoEstudiante = { nombre, carrera };
    fetch('http://localhost:8080/estudiantes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json', // Le decimos a Java: "Te envío JSON"
      },
      body: JSON.stringify(nuevoEstudiante), // Convertimos el objeto JS a texto JSON
    })
      .then(() => {
        alert("¡Estudiante guardado!");
        setNombre(""); // Limpiamos el formulario
        setCarrera("");
        cargarEstudiantes(); // Recargamos la lista para ver el nuevo
      });
  };

  const eliminarEstudiante = (id) => {
    // Usamos comillas invertidas `` (backticks) para meter el ID en la URL
    fetch(`http://localhost:8080/estudiantes/${id}`, {
      method: 'DELETE' // ¡Método DELETE!
    })
    .then(() => {
        cargarEstudiantes();
    });
  };

  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>🎓 Gestión de Estudiantes</h1>

      {/* 3. EL FORMULARIO VISUAL */}
      <div style={{ background: "#f0f0f0", padding: "20px", marginBottom: "20px" }}>
        <h2>Agregar Nuevo</h2>
        <form onSubmit={manejarEnvio}>
          <input 
            type="text" 
            placeholder="Nombre" 
            value={nombre}
            onChange={(e) => setNombre(e.target.value)} 
            required 
          />
          <input 
            type="text" 
            placeholder="Carrera" 
            value={carrera}
            onChange={(e) => setCarrera(e.target.value)} 
            required 
          />
          <button type="submit">Guardar</button>
        </form>
      </div>

      <h2>Lista de Clase</h2>
      <div className="card-container">
        {estudiantes.map(estudiante => (
          <div key={estudiante.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <h3>{estudiante.nombre}</h3>
            <p>Carrera: {estudiante.carrera}</p>
            <button onClick={() => eliminarEstudiante(estudiante.id)} style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
                Eliminar X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;