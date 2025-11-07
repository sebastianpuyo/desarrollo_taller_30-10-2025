function Edad({ usuarios }) {
  return (
    <div>
      <h3>Edades:</h3>
      {usuarios.map((usuario, index) => (
        <p key={index}>
          {usuario.nombre} —{" "}
          {usuario.edad >= 18 ? "Mayor de edad" : "Menor de edad"}
        </p>
      ))}
    </div>
  );
}

export default Edad;