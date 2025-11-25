
import config from '../config.js'
import ModelFactory from '../model/DAOs/itemsFactoryDAO.js'
import { validar } from './validaciones/itemsValidator.js'
import crypto from "crypto";

class Servicio {
    #model = null
    #atributo = null

    constructor() {
        this.#model = ModelFactory.get(config.MODO_PERSISTENCIA)
        this.atributo = config.GET_ATRIBUTO
    }

    //obtenerItems = async function(id, atributo) {     // function
    obtenerItems = async function(id) {     // function
        if(id) {
            //console.log("service " + id)
            const item = await this.#model.obtenerItem(id)
            //console.log("service: " + item)
            return item
        }
        else {
            //console.log('sin id')
            const items = await this.#model.obtenerItems()

            const itemsJoin = items.map(i => i[this.atributo]).join(" ");

            return itemsJoin
        }
    }

    guardarItem = async item => {
        //validación específica
        const res = validar(item)
        //console.log(item)
        if(res.result) {
            const itemValidado = {
                id: crypto.randomUUID()
                ,...item
                ,timestamp: Date.now()
            }
            //console.log(itemValidado)

            const itemGuardado = await this.#model.guardarItem(itemValidado)

            return itemGuardado
        }
        else {
            //console.log(res.errors)
            //throw new Error(res.error.details)
            throw new Error(res.errors)
        }
    }
}

export default Servicio