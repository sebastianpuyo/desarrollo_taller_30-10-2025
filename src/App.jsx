
import Saludo from "./Saludo"
import Nombre from "./Nombre"
import Listanombres from "./Listanombres"
import Edad  from "./Edad"
import TarjetaUsuario from "./Tarjetausuario"
function App() {
  const lista=["carlos", "andres", "juan"]
  const usuarios=[
    {nombre:"sebastian", edad:30, ciudad:"popayan"},
    {nombre:"andres", edad:12, ciudad:"cali"}
  ]
  return (
      <div>
        <Saludo></Saludo>
        <Nombre nombre={"sebastian"}></Nombre>
        <Listanombres nombres={lista}></Listanombres>
        <Edad usuarios={usuarios}></Edad>
        <TarjetaUsuario nombre="Alexandra" edad={20} ciudad="Medellín" />
        <TarjetaUsuario nombre="Cristian" edad={16} ciudad="Bogotá" />
        <TarjetaUsuario nombre="Laura" edad={25} ciudad="Cali" ></TarjetaUsuario>



      </div>

  )
}

export default App
