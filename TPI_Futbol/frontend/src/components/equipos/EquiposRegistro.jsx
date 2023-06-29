import React from "react";
import {useForm} from "react-hook-form";

export default function EquiposRegistro({	
    AccionABMC,
    Item,
    Grabar, 
    Volver,
    Presidentes,
    Estadios,
}) {
    const {
        register,
        handleSubmit,
        formState: {errors, touchedFields, isValid, isSubmitted},
    } = useForm({values: Item});

    const onSubmit = (data) => {
        Grabar(data);
    };

    if (!Item) return null;
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="container-fluid">
                <fieldset disabled={AccionABMC === "C"}>
                {/* Nombre */}
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label  className="col-form-label" htmlFor="nombre">
                            Nombre:<span className="text-danger">*</span>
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
                            value: 55,
                            message: "Nombre debe tener como máximo 55 caracteres",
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

                {/* Pais */}
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label  className="col-form-label" htmlFor="pais">
                            Pais:<span className="text-danger">*</span>
                        </label>
                    </div>
                    <div className="col-sm-8 col-md-6">
                        <input
                            type="text"
                            {...register("pais", {
                                required: {value: true, message: "Pais es requerido"},
                                minLength: {
                                    value: 3,
                                    message: "Pais debe tener al menos 3 caracteres",
                                },
                                maxLength: {
                                    value: 30,
                                    message: "Pais debe tener como máximo 30 caracteres",
                                },
                            })}
                            className={ "form-control " + (errors?.pais ? "is-invalid" : "")}

                            autoFocus
                        />
                        {errors?.pais && touchedFields.pais && (
                            <div className="invalid-feedback">
                                {errors?.pais?.message}
                            </div>
                        )}
                    </div>
                </div>

                {/* Fecha Fundacion */}
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label  className="col-form-label" htmlFor="fundacion">
                            Fecha Fundacion:<span className="text-danger">*</span>
                        </label>
                    </div>
                    <div className="col-sm-8 col-md-6">
                        <input

                            type="date"
                            {...register("fundacion", {
                                required: {value: true, message: "Fecha Fundacion es requerido"},
                            })}
                            className={ "form-control " + (errors?.fundacion ? "is-invalid" : "")}
                            autoFocus
                        />
                        {errors?.fundacion && touchedFields.fundacion && (
                            <div className="invalid-feedback">
                                {errors?.fundacion?.message}
                            </div>
                        )}
                    </div>
                </div>

                {/* Titulos */}
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label  className="col-form-label" htmlFor="titulos">
                            Titulos:<span className="text-danger">*</span>
                        </label>
                    </div>
                    <div className="col-sm-8 col-md-6">
                        <input

                            type="integer"
                            {...register("titulos", {
                                required: {value: true, message: "Titulos es requerido"},
                            })}
                            className={ "form-control " + (errors?.titulos ? "is-invalid" : "")}
                            autoFocus
                        />
                        {errors?.titulos && touchedFields.titulos && (
                            <div className="invalid-feedback">
                                {errors?.titulos?.message}
                            </div>
                        )}
                    </div>

                </div>

                {/* Presidente */}
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label  className="col-form-label" htmlFor="presidente">
                            Presidente:<span className="text-danger">*</span>
                        </label>
                    </div>
                    <div className="col-sm-8 col-md-6">
                        <select
                            type="integer"
                            {...register("presidente", {
                                required: {value: true, message: "Presidente es requerido"},
                            })}
                            className={ "form-control " + (errors?.presidente ? "is-invalid" : "")}
                            autoFocus
                        >
                        <option value="" key={1}></option>
                        {Presidentes.map((x) => (
                            <option value={x.id_presidente} key={x.id_presidente}>
                            {x.nombre}
                          </option>
                        ))}
                        </select>
                        {errors?.presidente && touchedFields.presidente && (
                            <div className="invalid-feedback">
                                {errors?.presidente?.message}
                            </div>
                        )}
                    </div>
                </div>

                {/* Estadio */}
                <div className="row">
                    <div className="col-sm-4 col-md-3 offset-md-1">
                        <label  className="col-form-label" htmlFor="estadio">
                            Estadio:<span className="text-danger">*</span>
                        </label>
                    </div>
                    <div className="col-sm-8 col-md-6"> 
                        <select
                            type="integer"
                            {...register("estadio", {
                                required: {value: true, message: "Estadio es requerido"},
                            })}
                            className={ "form-control " + (errors?.estadio ? "is-invalid" : "")}
                            autoFocus
                        >
                        <option value="" key={1}></option>
                        {Estadios.map((x) => (
                            <option value={x.id_estadio} key={x.id_estadio}>
                            {x.nombre}
                          </option>
                        ))}
                        </select>

                        {errors?.estadio && touchedFields.estadio && (
                            <div className="invalid-feedback">
                                {errors?.estadio?.message}
                            </div>
                        )}
                    </div>
                </div>

        </fieldset>
    
    {/* Botones */}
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