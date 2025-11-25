
import Joi from "joi"

function cargaValidaciones() {
  try {
    return JSON.parse(process.env.VALIDACIONES);
  } catch (err) {
    console.error("Error al parsear validaciones definidas en el archivo de environment.");
    throw err;
  }
}

function armaSchema(validaciones) {
  const schemaDef = {};

  for (const [atributo, validacion] of Object.entries(validaciones)) {
    let atributoSchema;

    // Tipo de dato
    switch (validacion.type) {
      case "number":
        atributoSchema = Joi.number();
        break;
      case "boolean":
        atributoSchema = Joi.boolean();
        break;
      default:
        atributoSchema = Joi.string();
    }

    // Reglas adicionales
    if (validacion.alphanum) atributoSchema = atributoSchema.alphanum();
    if (validacion.min !== undefined) atributoSchema = atributoSchema.min(validacion.min);
    if (validacion.max !== undefined) atributoSchema = atributoSchema.max(validacion.max);
    if (validacion.required) atributoSchema = atributoSchema.required();

    schemaDef[atributo] = atributoSchema;
  }

  return Joi.object(schemaDef);
}

export function validar(item) {
  const validaciones = cargaValidaciones();
  //console.log(validaciones)
  const schema = armaSchema(validaciones);

  const { error } = schema.validate(item, { abortEarly: false });

  if (error) {
        const errorMsg = error.details.map(d => d.message)
        //console.log(errorMsg)
        return { result: false, errors: errorMsg}
  }

  return { result: true };
}

/*
export const validar = item => {
    const itemSchema = Joi.object({
        palabra: Joi.string().alphanum().min(1).max(15).required(),
    })

    const { error } = itemSchema.validate(item, { abortEarly: false });

    if(error) {
        const errorMsg = error.details.map(d => d.message)
        //console.log(errorMsg)
        return { result: false, errors: errorMsg}
    }
    return { result: true}
}
    */