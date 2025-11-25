import CnxMongoDB from "../DBMongo.js"

class Model {
    #coleccion = ''

    constructor() {
        this.#coleccion = CnxMongoDB.coleccion
    }

    obtenerItems = async () => {
        if(!CnxMongoDB.connectionOK) throw new Error('ERROR CNX BASE DE DATOS') 

        const items = await CnxMongoDB.db.collection(this.#coleccion).find({}).toArray()

        //console.log(this.#coleccion)
        //console.log(items)

        return items
    }

    obtenerItem = async id => {
        if(!CnxMongoDB.connectionOK) throw new Error('ERROR CNX BASE DE DATOS') 
        //console.log(id)
        //const item = await CnxMongoDB.db.collection('item').findOne({_id: ObjectId.createFromHexString(id)})
        const item = await CnxMongoDB.db.collection(this.#coleccion).findOne({ id });

        //console.log(this.#coleccion)
        //console.log(item)

        return item || {}
    }

    guardarItem = async item => {
        if(!CnxMongoDB.connectionOK) throw new Error('ERROR CNX BASE DE DATOS') 

        await CnxMongoDB.db.collection(this.#coleccion).insertOne(item)

        //console.log(this.#coleccion)
        //console.log(item)

        return item
    }
}

export default Model