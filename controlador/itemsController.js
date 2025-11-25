import Servicio from '../servicio/itemsService.js'

class Controlador {
    #servicio = null

    constructor() {
        this.#servicio = new Servicio()
    }

    obtenerItems = async (req,res) => {
        try {
            const { id } = req.params
            //console.log("controlador " + id)
            //agrego atributo por el cual se concatena porque queria hacerlo algo mas dinamico como el schema del validador
            //const items = await this.#servicio.obtenerItems(id,"palabra")
            const items = await this.#servicio.obtenerItems(id)

            if(!Object.keys(items).length) throw new Error('No existen items')
            
            res.json(items)
        }
        catch(error) {
            res.status(500).json({error: error.message})
        }
    }

    guardarItem = async (req,res) => {
        try {
            const item = req.body

            //validación genérica
            if(!Object.keys(item).length) throw new Error('El item está vacío')

            const itemGuardado = await this.#servicio.guardarItem(item)
            
            res.json(itemGuardado)
        }
        catch(error) {
            res.status(500).json({error: error.message})
        }
    }
}

export default Controlador