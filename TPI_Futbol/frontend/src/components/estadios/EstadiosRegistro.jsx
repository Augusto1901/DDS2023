import React from "react";
import {useForm} from "react-hook-form";

export default function EstadiosRegistro({
  AccionABMC,
  Item,
  Volver,
  Grabar,
}) {
  const {
    register,
    handleSubmit,
    formState: {errors, touchedFields,isValid, isSubmitted},
  } = useForm ({ values: Item });

  const onSubmit = (data) => {
    Grabar(data);
  };
  if (!Item) return null;
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="container-fluid">

        <fieldset disabled={AccionABMC === "C" }> 

          {/* nombre */}
          <div className="row">
            <div className="col-sm-4 col-md-3 offset-md-1">
            <label className="col-form-label" htmlFor="nombre">
                  nombre<span className="text-danger">*</span>:
                </label>
              </div>
              <div className="col-sm-8 col-md-6">
              <input
                type="text"
                {...register("nombre", {
                  required: { value: true, message: "Nombre es requerido" },
                  minLength: {
                    value: 4,
                    message: "Nombre debe tener al menos 4 caracteres",
                  },
                  maxLength: {
                    value: 30,
                    message: "Nombre debe tener como máximo 30 caracteres",
                  },
                })}
                autoFocus
                className={
                  "form-control " + (errors?.nombre ? "is-invalid" : "")
                }
              />
              {errors?.nombre && touchedFields.nombre && (
                <div className="invalid-feedback">
                  {errors?.nombre?.message}
                </div>
              )}
              </div>
            </div>

            {/* Capacidad */}
            <div className="row">
              <div className="col-sm-4 col-md-3 offset-md-1">
                <label className="col-form-label" htmlFor="capacidad">
                  capacidad<span className="text-danger">*</span>:
                </label>
              </div>
              <div className="col-sm-8 col-md-6">
                <input
                  type="integer"
                  {...register("capacidad", {
                    required: {
                      value: true,
                      message: "Capacidad es requerida",
                    },
                  })}
                  autoFocus
                  className={
                    "form-control " + (errors?.capacidad ? "is-invalid" : "")
                  }
                />
                {errors?.capacidad && touchedFields.capacidad && (
                  <div className="invalid-feedback">
                    {errors?.capacidad?.message}
                  </div>        
                )}
              </div>
            </div>

            {/* fecha_inauguración */}
            <div className="row">
              <div className="col-sm-4 col-md-3 offset-md-1">
                <label className="col-form-label" htmlFor="fecha_inauguracion">
                  fecha_inauguracion<span className="text-danger">*</span>:
                </label>
              </div>
              <div className="col-sm-8 col-md-6">
                <input
                  type="date"
                  {...register("fecha_inauguracion", {
                    required: {
                      value: true,
                      message: "Fecha de inauguracion es requerida",
                    },
                  })}
                  autoFocus
                  className={
                    "form-control " +
                    (errors?.fecha_inauguracion ? "is-invalid" : "")
                  }
                />
                {errors?.fecha_inauguracion && touchedFields.fecha_inauguracion && (
                  <div className="invalid-feedback">
                    {errors?.fecha_inauguracion?.message}
                  </div>
                )}
              </div>
            </div>

            
            
            

          
        </fieldset>

       {/* Botones Grabar, Cancelar/Volver' */}
       <hr />
        <div className="row justify-content-center">
          <div className="col text-center botones">
            {AccionABMC !== "C" && (
              <button type="submit" className="btn btn-primary">
                <i className="fa fa-check"></i> Grabar
              </button>
            )}
            <button
              type="button"
              className="btn btn-warning"
              onClick={() => Volver()}
            >
              <i className="fa fa-undo"></i>
              {AccionABMC === "C" ? " Volver" : " Cancelar"}
            </button>
          </div>
        </div>

        {/* texto: Revisar los datos ingresados... */}
        {!isValid && isSubmitted && (
          <div className="row alert alert-danger mensajesAlert">
            <i className="fa fa-exclamation-sign"></i>
            Revisar los datos ingresados...
          </div>
        )}

      </div>
    </form>
  );
}