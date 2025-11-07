function Listanombres({nombres}){
    return(
        <div>
            {nombres.map((u)=>(
                <p>{u}</p>
            ))}

        </div>

    )
}
export default Listanombres