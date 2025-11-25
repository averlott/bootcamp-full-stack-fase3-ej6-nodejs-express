import ModelFS from "./itemsFSDAO.js"
import ModelMongoDB from "./itemsMongoDAO.js"


class ModelFactory {
    static get(modoPersistencia) {
        switch(modoPersistencia) {
            case 'FS':
                console.log('*** Persistiendo en File System ***')
                return new ModelFS()

            case 'MONGODB':
                console.log('*** Persistiendo en Base de Datos MongoDB ***')
                return new ModelMongoDB()

            default:
                console.log('*** Persistiendo en File System (default) ***')
                return new ModelFS()
        }
    }
}

export default ModelFactory