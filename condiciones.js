// datos d ela condición

const cupoCata = 8;
const inscritos= 8 ;

//condicional de cata abierta o llena 
//si el número de cupos es mayor al número de inscritos da "Hay cupos, abrir reserva" 
//si no , entrega "cata llena, ofrecer lista de espera"
if (cupoCata > inscritos) {
    console.log ("Hay cupos,abrir reserva");
} else {
    console.log ("Cata llena,ofrecer lista de espera");
}
