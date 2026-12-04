console.log ("V60")
console.log ("Kyoto drip")
console.log("Siphon")
console.log("Prensa Francesa")

//lista de metodos, se llama arrays
const metodos=["V60", "Kyoto drip", "Siphon", "Prensa Francesa"] ;

//instrucción que recorre la lista de metodos de preparación del cafe una por una y hace algo con cada elemento (metodo) 

for(const metodo of metodos) {
    console.log(metodo);
}
console.log ("fin del programa")

//ejemplo de bucle de reservas en un dia 

const reservasDelDia = [2,1,2,1,2] ;
let totalTazas = 0

for (const cantidad of reservasDelDia) {
    totalTazas = totalTazas + cantidad;
}

//ejemplo de un for que corre pero no hace lo que queremos 
 
console.log (totalTazas)