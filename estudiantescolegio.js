let colegio = {
  nombreColegio: "Colegio Central",
  profesor: "Carlos Lopez",

  estudiantes: [
    {
      nombre: "Ana",
      edad: 18,
      materias: [
        {nombre:"matematicas", nota:4.5},
        {nombre:"ingles", nota:3.8},
        {nombre:"programacion", nota:4.2}
      ]
    },
    {
      nombre: "Carlos",
      edad: 19,
      materias: [
        {nombre:"matematicas", nota:3.5},
        {nombre:"ingles", nota:4.0},
        {nombre:"programacion", nota:3.9}
      ]
    },
    {
      nombre: "Luisa",
      edad: 18,
      materias: [
        {nombre:"matematicas", nota:4.8},
        {nombre:"ingles", nota:4.3},
        {nombre:"programacion", nota:4.6}
      ]
    },
    {
      nombre: "Pedro",
      edad: 20,
      materias: [
        {nombre:"matematicas", nota:3.9},
        {nombre:"ingles", nota:3.7},
        {nombre:"programacion", nota:4.1}
      ]
    },
    {
      nombre: "Maria",
      edad: 19,
      materias: [
        {nombre:"matematicas", nota:4.2},
        {nombre:"ingles", nota:4.0},
        {nombre:"programacion", nota:4.4}
      ]
    }
  ]
}

//recorrer estudiantes
colegio.estudiantes.forEach((e)=>{

  let suma = 0

  for(let i=0;i<e.materias.length;i++){
    suma = suma + e.materias[i].nota
  }

  let promedio = suma / e.materias.length

  promedio = Math.round(promedio * 100) / 100

  console.log("colegio:", colegio.nombreColegio)
  console.log("profesor:", colegio.profesor)
  console.log("estudiante:", e.nombre)
  console.log("promedio:", promedio)

})