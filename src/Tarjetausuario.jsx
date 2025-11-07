function TarjetaUsuario({ nombre, edad, ciudad }) {
  return (
    <div style={{
      border: "2px solid #333",
      borderRadius: "10px",
      padding: "10px",
      margin: "10px",
      width: "250px",
      textAlign: "center",
      backgroundColor: "#62bde8ff",
       
      
    }}>
      <h2>{nombre}</h2>
      <p>Edad: {edad}</p>
      <p>Ciudad: {ciudad}</p>
    </div>
  );
}

export default TarjetaUsuario;