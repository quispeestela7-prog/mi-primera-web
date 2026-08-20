//const boton=document.querySelector("#btncolor")
//
//let parrafos=document.querySelectorAll(".texto")
//
//boton.addEventListener("click",
//    function(){
//
//    
//    for(i=0;i<parrafos.length;i++){
//    
//        parrafos[0].style.color="white";
//        parrafos[0].style.background="lightblue";
//        parrafos[1].style.color="yellow";
//        parrafos[1].style.background="white";
//        parrafos[2].style.color="white";
//        parrafos[2].style.background="lightblue";
// // ejemplo para hacer la bandera argentina
//        
//    }
//}
//
//)
//
    
const boton=document.querySelector("#btncolor")

let parrafos=document.querySelectorAll(".texto")


boton.addEventListener("click",
    function(){
        const parrafon=document.createElement("p")
        parrafon.textContent="hola mundo";
        document.body.appendChild(parrafon)

        for(i=0;i<parrafos.length;i++){

        }
    }
)