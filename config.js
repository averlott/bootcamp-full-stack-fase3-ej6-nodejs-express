import dotenv from 'dotenv'

dotenv.config()
/*
console.log('process.env:', process.env.PORT)
console.log('process.env:', process.env.MODO_PERSISTENCIA)
console.log('process.env:', process.env.NOMBRE_ARCHIVO)
console.log('process.env:', process.env.STRCNX)
console.log('process.env:', process.env.BASE)
console.log('process.env:', process.env.COLECCION)
console.log('process.env:', process.env.VALIDACIONES)
console.log('process.env:', process.env.GET_ATRIBUTO)
*/
const PORT = process.env.PORT || 8080
const MODO_PERSISTENCIA =  process.env.MODO_PERSISTENCIA || 'FS'
//FS
const NOMBRE_ARCHIVO = process.env.NOMBRE_ARCHIVO || 'items.json'
//MONGODB
const STRCNX = process.env.STRCNX || 'mongodb://localhost:27017'
const BASE = process.env.BASE || 'test'
const COLECCION = process.env.COLECCION || 'items'
//VALIDACIONES
const VALIDACIONES = process.env.VALIDACIONES || '{}'
//ATRIBUTO DEL SCHEMA A CONCATENAR EN EL GET
const GET_ATRIBUTO = process.env.GET_ATRIBUTO || ''
/*
console.log('const:', PORT)
console.log('const:', MODO_PERSISTENCIA)
console.log('const:', NOMBRE_ARCHIVO)
console.log('const:', STRCNX)
console.log('const:', BASE)
console.log('const:', COLECCION)
console.log('const:', VALIDACIONES)
console.log('const:', GET_ATRIBUTO)
*/
export default {
    PORT
    ,MODO_PERSISTENCIA
    //FS
    ,NOMBRE_ARCHIVO
    //MONGODB
    ,STRCNX
    ,BASE
    ,COLECCION
    ,VALIDACIONES
    ,GET_ATRIBUTO
}