import express from 'express'
import router from './router/itemsRouter.js'


class Server {
    #port = null
    #router = null

    constructor(port) {
        this.#port = port
        this.#router = new router()
    }

    start() {
        const app = express()
        app.use(express.json())

        app.use(express.static('public')) 

        /* --------------------------------------------------------- */
        /*              Servicio API RESTful ECommerce               */
        /* --------------------------------------------------------- */
        app.use('/api/items', this.#router.config())

        const PORT = this.#port
        const server = app.listen(PORT, () => console.log(`Servidor http express escuchando en http://localhost:${PORT}`))
        server.on('error', error => console.log(`Error en servidor http: ${error.message}`))
    }
}

export default Server