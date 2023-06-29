import React from "react";
import { useForm } from "react-hook-form";

export default function PresidentesRegistro({
  AccionABMC,
  Item,
  Grabar,
  Volver,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, isValid, isSubmitted },
  } = useForm({ values: Item });

  const onSubmit = (data) => {
    Grabar(data);
  };
  if (!Item) return null;
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="container-fluid">

        <fieldset disabled={AccionABMC === "C"}>

          {/* campo nombre */}
          <div className="row">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="nombre">
                Nombre<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                {...register("nombre", {
                  required: { value: true, message: "Nombre es requerido" },
                  minLength: {
                    value: 2,
                    message: "Nombre debe tener al menos 2 caracteres",
                  },
                  maxLength: {
                    value: 55,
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

          {/* campo fecha_nacimiento */}
          <div className="row">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="fecha_nacimiento">
                Fecha de Nacimiento<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="date"
                {...register("fecha_nacimiento", {
                  required: { value: true, message: "Fecha de nacimiento es requerido" },
                  min: {
                    value: 5,
                    message: "Fecha de nacimiento debe tener al menos 2 caracteres",
                  },
                  max: {
                    value: 55,
                    message: "Fecha de nacimiento debe tener como máximo 30 caracteres",
                  },
                })}
                className={
                  "form-control " + (errors?.fecha_nacimiento ? "is-invalid" : "")
                }
              />
              <div className="invalid-feedback">{errors?.fecha_nacimiento?.message}</div>
            </div>
          </div>

          

          {/* campo nacionalidad */}
          <div className="row">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="nacionalidad">
                Nacionalidad<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                {...register("nacionalidad", {
                  required: {
                    value: true,
                    message: "Nacionalidad es requerido",
                  },
                })}
                className={
                  "form-control" + (errors?.nacionalidad ? " is-invalid" : "")
                }
              />
              <div className="invalid-feedback">
                {errors?.nacionalidad?.message}
              </div>
            </div>
          </div>

          {/* campo fecha inicio gestion */}
          <div className="row">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="fecha_inicio_gestion">
                Fecha Inicio Gestion<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="date"
                {...register("fecha_inicio_gestion", {
                  required: { value: true, message: "Fecha inicio gestion es requerido" }
                })}
                className={
                  "form-control " + (errors?.fecha_inicio_gestion ? "is-invalid" : "")
                }
              />
              <div className="invalid-feedback">
                {errors?.fecha_inicio_gestion?.message}
              </div>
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