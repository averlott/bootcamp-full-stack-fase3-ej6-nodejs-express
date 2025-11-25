import fs from 'fs'
import FS from "../FS.js"

class Model {
    #nombreArchivo = ''

    constructor() {
        this.#nombreArchivo = FS.nombreArchivo
    }

    // --------------- Funciones para acceder al sistema de archivo (read/write) -------------
    #leerArchivo = async nombre => {
        let items = []
        try {
            items = JSON.parse(await fs.promises.readFile(nombre, 'utf-8'))
            //console.log(items)
        }
        catch {}

        return items
    }

    #escribirArchivo = async (nombre, items) => {
        await fs.promises.writeFile(nombre, JSON.stringify(items, null, '\t'))
    }
    // ---------------------------------------------------------------------------------------

    obtenerItems = async () => {
        const items = await this.#leerArchivo(this.#nombreArchivo)
        return items
    }

    obtenerItem = async id => {
        const items = await this.#leerArchivo(this.#nombreArchivo)
        const item = items.find(p => p.id == id)
        return item || {}
    }

    guardarItem= async item => {
        const items = await this.#leerArchivo(this.#nombreArchivo)
        //item.id = String((parseInt(items[items.length-1]?.id) || 0) + 1)   // ?. optional chaining con || short circuit operator
        items.push(item)
        await this.#escribirArchivo(this.#nombreArchivo, items)

        return item
    }
}

export default Model