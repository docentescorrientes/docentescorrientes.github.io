class Aumentos {
  constructor() {
    this.datos = {};
  }

  agregarAumento(codigo, anio, mes, cantidad, tipo) {
    const clave = `${codigo}-${anio}-${mes}-${tipo}`;
    this.datos[clave] = (this.datos[clave] || 0) + cantidad;
  }

  obtenerTotalPorCodigoHasta(codigo, anio, mes, tipo) {
    return Object.keys(this.datos)
      .filter(clave => {
        const [cod, a, m, t] = clave.split("-").map((v, i) => (i > 0 && i < 3 ? parseInt(v) : v));
        return cod === codigo && t === tipo && (a < anio || (a === anio && m <= mes));
      })
      .reduce((total, clave) => total + this.datos[clave], 0);
  }

  obtenerTotalPorCodigoAnteriorA(codigo, anio, mes, tipo) {
    return Object.keys(this.datos)
      .filter(clave => {
        const [cod, a, m, t] = clave.split("-").map((v, i) => (i > 0 && i < 3 ? parseInt(v) : v));
        return cod === codigo && t === tipo && (a < anio || (a === anio && m < mes));
      })
      .reduce((total, clave) => total + this.datos[clave], 0);
  }
};


// Agregar abajo de cada código el incremento (código, año, mes, incremento, b) (orden), ejemplo aumentos.agregarAumento("1 Básico", 2025, 3, 15800, "b");:
const aumentos = new Aumentos();
aumentos.agregarAumento("1 Básico", 2024, 8, 142536.75, "b");
aumentos.agregarAumento("1 Básico", 2024, 10, 15000, "b");
aumentos.agregarAumento("1 Básico", 2025, 3, 20000, "b");
aumentos.agregarAumento("1 Básico", 2025, 8, 22000, "b");
aumentos.agregarAumento("1 Básico", 2026, 3, 12000, "b");
aumentos.agregarAumento("1 Básico", 2026, 6, 22000, "b");
aumentos.agregarAumento("1 Básico", 2026, 12, 24000, "b");

// Grises: (Neto * 4/3)
aumentos.agregarAumento("193 Adicional Remunerativo Docente C/A (en dos cargos)", 2023, 4, 33500 * 4 / 3, "g"); // Tope: hasta dos cargos 11/03/25 se modificó, antes 1 cargo


aumentos.agregarAumento("603 Plus Unificado Remunerativo (solo un cargo)", 2024, 7, 47000 * 4 / 3, "g"); // Tope: hasta un cargo
aumentos.agregarAumento("603 Plus Unificado Remunerativo (solo un cargo)", 2024, 8, 8000 * 4 / 3, "g"); // Tope: hasta un cargo
aumentos.agregarAumento("603 Plus Unificado Remunerativo (solo un cargo)", 2025, 7, 55000 * 4 / 3, "g"); // Tope: hasta un cargo

aumentos.agregarAumento("625 Plus de Refuerzo Remunerativo (solo un cargo)", 2024, 7, 42000 * 4 / 3, "g"); // Tope: hasta un cargo
aumentos.agregarAumento("625 Plus de Refuerzo Remunerativo (solo un cargo)", 2024, 8, 8000 * 4 / 3, "g"); // Tope: hasta un cargo
aumentos.agregarAumento("625 Plus de Refuerzo Remunerativo (solo un cargo)", 2025, 7, 50000 * 4 / 3, "g"); // Tope: hasta un cargo

aumentos.agregarAumento("629 Adicional Remunerativo 2° Cargo (solo en el 2° cargo)", 2023, 9, 10000 * 4 / 3, "g"); // ## Tope: hasta un cargo en el segundo

aumentos.agregarAumento("632 Complemento Docente Provincial (en 2 cargos)", 2024, 9, 48700 * 4 / 3, "g"); // ### Tope: hasta dos cargos.
aumentos.agregarAumento("632 Complemento Docente Provincial (en 2 cargos)", 2024, 10, 7825 * 4 / 3, "g"); // ### Tope: hasta dos cargos.
aumentos.agregarAumento("632 Complemento Docente Provincial (en 2 cargos)", 2025, 3, 30000 * 4 / 3, "g"); // ### Tope: hasta dos cargos.
aumentos.agregarAumento("632 Complemento Docente Provincial (en 2 cargos)", 2025, 8, 149125 * 4 / 3, "g"); // ### Tope: hasta dos cargos.
aumentos.agregarAumento("632 Complemento Docente Provincial (en 2 cargos)", 2026, 3, 99343.74 * 4 / 3, "g"); // ### Tope: hasta dos cargos.
aumentos.agregarAumento("632 Complemento Docente Provincial (en 2 cargos)", 2026, 6, 75000 * 4 / 3, "g"); // ### Tope: hasta dos cargos.
aumentos.agregarAumento("632 Complemento Docente Provincial (en 2 cargos)", 2026,12, 90000 * 4 / 3, "g"); // ### Tope: hasta dos cargos.

// Negros: cod3SalFam (cod3xHijo, cod3xHijoDisc, cod3Esc, cod3EscDisc, Cod3AnualComplemVacac, cod3AyEsc), cod171CompDocPcial, cod622BonoNav3Tramos(dic100,ene200, feb200)
aumentos.agregarAumento("171 Compensador Docente Provincial (en 2 cargos)", 2024, 9, 251500, "n"); // ### Tope: hasta dos cargos
aumentos.agregarAumento("171 Compensador Docente Provincial (en 2 cargos)", 2024, 10, 35000, "n"); // ### Tope: hasta dos cargos
aumentos.agregarAumento("171 Compensador Docente Provincial (en 2 cargos)", 2025, 3, 30000, "n"); // ### Tope: hasta dos cargos
aumentos.agregarAumento("171 Compensador Docente Provincial (en 2 cargos)", 2025, 8, -79125, "n"); // ### Tope: hasta dos cargos
aumentos.agregarAumento("171 Compensador Docente Provincial (en 2 cargos)", 2026, 3, -59343.75, "n"); // ### Tope: hasta dos cargos (ESTE)

aumentos.agregarAumento("3 Asignación por hijo", 2024, 1, 22000, "n"); // Tope: hasta un cargo y 2 hijos
aumentos.agregarAumento("3 Asignación por hijo", 2024, 2, 8000, "n"); // Tope: hasta un cargo y 2 hijos
aumentos.agregarAumento("3 Asignación por hijo", 2025, 3, 70000, "n"); // Tope: hasta un cargo y 2 hijos
aumentos.agregarAumento("3 Asignación por hijo", 2026, 5, 50000, "n"); // Tope: hasta un cargo y 2 hijos

aumentos.agregarAumento("3 Asignación por hijo discapacitado", 2024, 1, 33000, "n"); // Tope: hasta un cargo y 2 hijos
aumentos.agregarAumento("3 Asignación por hijo discapacitado", 2024, 2, 12000, "n"); // Tope: hasta un cargo y 2 hijos

aumentos.agregarAumento("3 Asignación por escolaridad", 2011, 1, 60, "n"); // Tope: hasta un cargo y 2 hijos
aumentos.agregarAumento("3 Asignación por escolaridad de hijo discapacitado", 2011, 1, 120, "n"); // Tope: hasta un cargo y 2 hijos

aumentos.agregarAumento("3 Ayuda Escolar (marzo)", 2024, 1, 20000, "n"); // Tope: hasta un cargo y 2 hijos
aumentos.agregarAumento("3 Ayuda Escolar (marzo)", 2024, 2, 100000, "n"); // Tope: hasta un cargo y 2 hijos
aumentos.agregarAumento("3 Ayuda Escolar (marzo)", 2025, 3, 80000, "n"); // Tope: hasta un cargo y 2 hijos
aumentos.agregarAumento("3 Ayuda Escolar (marzo)", 2026, 3, 30000, "n"); // Tope: hasta un cargo y 2 hijos
aumentos.agregarAumento("3 Ayuda Escolar (marzo)", 2026, 11, 170000, "n"); // Tope: hasta un cargo y 2 hijos

aumentos.agregarAumento("622 Plus Extraordinario C. 1/3, 2/3 y 3/3 (NR)", 2026, 12, 200000, "n");
aumentos.agregarAumento("622 Plus Extraordinario C. 1/3, 2/3 y 3/3 (NR)", 2027, 3, -200000, "n");

// Descuentos: cod210SegVida -2163
aumentos.agregarAumento("210 Seguro de Vida (Life)", 2024, 10, -1553.67, "d"); // Tope: solo un cargo
aumentos.agregarAumento("210 Seguro de Vida (Life)", 2024, 11, -155.36, "d");
aumentos.agregarAumento("210 Seguro de Vida (Life)", 2024, 11, -222.17, "d");
aumentos.agregarAumento("210 Seguro de Vida (Life)", 2025, 10, -231.80, "d");
aumentos.agregarAumento("210 Seguro de Vida (Life)", 2026, 5, -130.00, "d");
aumentos.agregarAumento("210 Seguro de Vida (Life)", 2026, 7, -230.00, "d");
aumentos.agregarAumento("210 Seguro de Vida (Life)", 2026, 12, -252.27, "d");
// Descuentos: segurosCNP -4113.54
aumentos.agregarAumento("Seguros CNP (Banco Corrientes)", 2025, 5, -4113.54, "d"); // Tope: solo un cargo

export function obtenerValores(year, month, tipo) {
  const anio = parseInt(year);
  const mes = parseInt(month);
  const claves = Object.keys(aumentos.datos);
  const codigosUnicos = new Set(claves.map(clave => clave.split("-")[0])); // Extrae solo los códigos únicos
  const valores = [];
  codigosUnicos.forEach(codigo => {
    const total = aumentos.obtenerTotalPorCodigoHasta(codigo, anio, mes, tipo);
    if (total !== 0) {
      valores.push({ name: codigo, valor: total })
    };
  });
  return valores;
};

function buscarAumentos(anio, mes, dia) {
  const aumentosArray = Object.keys(aumentos.datos);
  const ultimoAumentoPorCodigo = {};
  const exportados = {};

  // Encontrar el último aumento por código hasta el mes y año dados
  aumentosArray.forEach(clave => {
    const [codigo, a, m, tipo] = clave.split("-").map((v, i) => (i > 0 && i < 3 ? parseInt(v) : v.trim()));

    if (a <= anio || (a > anio)) {
      const claveActual = `${codigo}-${tipo}`;

      if (!ultimoAumentoPorCodigo[claveActual] ||
        a > ultimoAumentoPorCodigo[claveActual].anio ||
        (a === ultimoAumentoPorCodigo[claveActual].anio && m > ultimoAumentoPorCodigo[claveActual].mes)) {
        ultimoAumentoPorCodigo[claveActual] = { anio: a, mes: m, monto: aumentos.datos[clave], tipo };
      }
    }
  });

  let tablaHTML = `
    <table class="table table-striped table-bordered text-center align-middle mb-0" style="min-width: 760px; table-layout: fixed;">
      <colgroup>
        <col style="width: 34%;">
        <col style="width: 14%;">
        <col style="width: 15%;">
        <col style="width: 13%;">
        <col style="width: 13%;">
        <col style="width: 11%;">
      </colgroup>
      <thead class="table-secondary">
        <tr>
          <th>Código</th>
          <th>Última Actualización<br>(Mes/Año)</th>
          <th>Monto del Último Aumento<br>(Neto)</th>
          <th>Total Bruto</th>
          <th>Total Neto</th>
          <th>% Actualización</th>
        </tr>
      </thead>
      <tbody>
  `;

  Object.keys(ultimoAumentoPorCodigo).forEach(clave => {
    const { anio, mes, monto, tipo } = ultimoAumentoPorCodigo[clave];
    const codigo = clave.split("-")[0];
    let codigoMostrar = codigo;
    if (codigo === "1 Básico") {
      codigoMostrar = "1 Básico (en todos los cargos y se bonifica)";
    }

    // Obtener el total acumulado hasta la fecha dada
    const totalAcumuladoHastaFecha = aumentos.obtenerTotalPorCodigoHasta(codigo, anio, mes, tipo);

    // Si el total acumulado es igual al último aumento, mostrar $0,00
    const montoMostrar = totalAcumuladoHastaFecha === monto ? 0 : monto;
    exportados[codigo] = { montoMostrar, totalAcumuladoHastaFecha, anio, mes, porcentajeActualizacion: 0 };
    const montoMostrarNeto = tipo === "b" || tipo === "g" ? montoMostrar * 0.75 : montoMostrar;

    // Obtener el total acumulado ANTERIOR a la fecha del último aumento
    const totalAcumuladoAnterior = aumentos.obtenerTotalPorCodigoAnteriorA(codigo, anio, mes, tipo);

    // Calcular % de actualización (último aumento / total acumulado anterior)
    const porcentajeActualizacion = totalAcumuladoAnterior ? (monto / totalAcumuladoAnterior) * 100 : 0;
    exportados[codigo].porcentajeActualizacion = porcentajeActualizacion;

    // Calcular Total Neto
    let totalNeto = totalAcumuladoHastaFecha;
    if (tipo === "b" || tipo === "g") {
      totalNeto = totalAcumuladoHastaFecha * 0.75;
    }

    // Determinar la clase de color según el tipo
    let rowClass = "";
    switch (tipo) {
      case "b": rowClass = "table-primary"; break;
      case "g": rowClass = "table-warning"; break;
      case "n": rowClass = "table-danger"; break;
      case "d": rowClass = "table-muted"; break;
    };

    tablaHTML += `
      <tr class="${rowClass}">
        <td class="text-start">${codigoMostrar}</td>
        <td class="text-nowrap">${mes}/${anio}</td>
        <td id="aumentoReferencia" class="text-nowrap">${formatNumero(montoMostrarNeto, "$")}</td>
        <td id="montoReferencia" class="text-nowrap">${formatNumero(totalAcumuladoHastaFecha, "$")}</td>
        <td id="netoReferencia" class="text-nowrap">${formatNumero(totalNeto, "$")}</td>
        <td class="text-nowrap">${formatNumero(porcentajeActualizacion.toFixed(2))}%</td>
      </tr>
    `;

    if (codigo === "1 Básico") {
      tablaHTML += `
      <tr class="table-primary">
        <td class="text-start">36 Ubicación Geográfica</td>
        <td id="ubicacionFecha" class="text-nowrap">—</td>
        <td id="ubicacionAumento" class="text-nowrap">—</td>
        <td id="ubicacionBruto">—</td>
        <td id="ubicacionNeto">—</td>
        <td id="ubicacionPorcentaje">—</td>
      </tr>
      <tr class="table-primary">
        <td class="text-start">37 Antigüedad</td>
        <td id="antiguedadFecha" class="text-nowrap">—</td>
        <td id="antiguedadAumento" class="text-nowrap">—</td>
        <td id="antiguedadBruto">—</td>
        <td id="antiguedadNeto">—</td>
        <td id="antiguedadPorcentaje">—</td>
      </tr>
      <tr class="table-primary">
        <td class="text-start">62 Ay. Material Didáctico</td>
        <td id="materialDidacticoFecha" class="text-nowrap">—</td>
        <td id="materialDidacticoAumento" class="text-nowrap">—</td>
        <td id="materialDidacticoBruto">—</td>
        <td id="materialDidacticoNeto">—</td>
        <td id="materialDidacticoPorcentaje">—</td>
      </tr>
      `;
    }
  });
  tablaHTML += `
  <tr><td colspan="6" style="height: 10px;"></td></tr> <!-- Fila en blanco -->
  <tr class="table-secondary">
    <td colspan="6" class="text-right small">*Resumen de aumentos a la fecha: ${dia}/${mes}/${anio}.
    En las categorías 7 (por horas cátedra) un cargo se consideran 15 horas cátedra para secundaria
    y 12 horas cátedra para superior.<br>El Cód.629 Adicional Remunerativo 2° Cargo se corresponde solo
    en el 2° cargo o 30 horas cátedras secundaria o 24 horas cátedras superior antes del mes de marzo
    del 2025 donde desapareció este ítem y colocaron el Cód.193 en dos cargos.</td>
  </tr>`;


  tablaHTML += `</tbody></table>`;
  const pruebaElement = document.getElementById("prueba");
  if (pruebaElement) {
    pruebaElement.innerHTML = tablaHTML;
  }

  return exportados;
};


// Llamar la función para generar la tabla
const fechaActual = new Date();
const anioActual = fechaActual.getFullYear();
const mesActual = fechaActual.getMonth() + 1;
const diaActual = fechaActual.getDate();

const exportados = buscarAumentos(anioActual, mesActual, diaActual);
export { exportados };

export function formatNumero(number, simbol = "") {
  const isNegative = number < 0;
  const absoluteNumber = Math.abs(number)
    .toFixed(2) // Asegura dos decimales
    .replace('.', ','); // Reemplaza punto por coma

  const formattedNumber = absoluteNumber.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return (isNegative ? `-${simbol}` : `${simbol}`) + formattedNumber;
};

export function formatNumeroCompacto(number, simbol = "") {
  const isNegative = number < 0;
  const absoluteNumber = Math.abs(number);
  const prefijo = isNegative ? `-${simbol}` : simbol;

  if (absoluteNumber >= 1000000) {
    return `${prefijo}${(absoluteNumber / 1000000).toLocaleString('es-AR', { maximumFractionDigits: 1 })} M`;
  }
  if (absoluteNumber >= 1000) {
    return `${prefijo}${(absoluteNumber / 1000).toLocaleString('es-AR', { maximumFractionDigits: 0 })} mil`;
  }

  return `${prefijo}${Math.round(absoluteNumber).toLocaleString('es-AR')}`;
};

export function obtenerNombreMes(numero) {
  let numeroMes = parseInt(numero); // Convertir a número si es un string
  const meses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];
  const monthSelect = document.getElementById("month");
  const selectedOption = monthSelect.options[monthSelect.selectedIndex].text;

  if (numeroMes == 6 && selectedOption === "1° SAC Junio") {
    return "1° SAC Junio";
  } else if (numeroMes == 12 && selectedOption === "2° SAC Diciembre") {
    return "2° SAC Diciembre";
  } else {
    return meses[numeroMes - 1]; // Restamos 1 porque los arrays comienzan en 0
  };
};
