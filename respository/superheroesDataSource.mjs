export default class SuperheroeDataSource {
    //Método abstracto para obtener todos los superhéroes
    obtenerTodos(){
        throw new Error('Este método debe ser implementado por la subclase');
    }
}