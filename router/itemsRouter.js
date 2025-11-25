import express from 'express'

import Controlador from '../controlador/itemsController.js'

class Router {
    #controlador = null
    constructor() {
        this.#controlador = new Controlador()
    }

    config() {
        const router = express.Router()

        router.get('{/:id}',this.#controlador.obtenerItems)
        router.post('/', this.#controlador.guardarItem)

        return router
    }
}

export default Router