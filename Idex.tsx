import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  RefreshCw, 
  Award,
  Lock,
  FileSpreadsheet,
  BookOpen
} from 'lucide-react';

// --- BASE DE DATOS DE PREGUNTAS ---
const preguntas = [
  {
    id: 1,
    pregunta: "¿Qué algoritmo de cifrado utiliza por defecto Excel 2013 y versiones posteriores para proteger los libros con contraseña?",
    opciones: [
      "RC4 de 40 bits",
      "AES-256 (Advanced Encryption Standard)",
      "DES de 56 bits",
      "RSA-2048"
    ],
    correcta: 1,
    explicacion: "A partir de Office 2013, Microsoft utiliza por defecto el algoritmo AES con una clave de 256 bits, proporcionando un nivel de cifrado de grado militar para la protección de archivos."
  },
  {
    id: 2,
    pregunta: "En el contexto de la protección de datos personales, ¿qué establece el principio de 'Limitación de la finalidad'?",
    opciones: [
      "Los datos no deben salir del país de origen bajo ninguna circunstancia.",
      "Solo pueden recolectarse datos si se cifran asimétricamente.",
      "Los datos deben recogerse con fines determinados, explícitos y legítimos, y no tratarse de manera incompatible con dichos fines.",
      "Los datos deben ser eliminados automáticamente después de 30 días de su captura."
    ],
    correcta: 2,
    explicacion: "Este principio fundamental (común en normativas como el RGPD) obliga a las organizaciones a usar los datos exclusivamente para la razón específica por la que fueron solicitados inicialmente al usuario."
  },
  {
    id: 3,
    pregunta: "¿Cuál es la diferencia fundamental técnica entre 'Proteger la estructura del libro' y 'Cifrar con contraseña' en Excel?",
    opciones: [
      "Proteger la estructura cifra los datos usando AES, Cifrar con contraseña usa RC4.",
      "No hay diferencia, ambos aplican el mismo algoritmo criptográfico.",
      "Proteger la estructura evita modificaciones (como añadir hojas) pero no cifra el archivo; Cifrar impide abrir el archivo sin clave mediante encriptación real.",
      "Proteger la estructura requiere internet, cifrar con contraseña funciona offline."
    ],
    correcta: 2,
    explicacion: "La protección de hojas/estructura es solo una barrera a nivel de interfaz (fácil de evadir si se altera el XML del archivo). El cifrado con contraseña aplica criptografía matemática a todo el documento."
  },
  {
    id: 4,
    pregunta: "¿Qué técnica criptográfica se caracteriza por emplear exactamente la misma clave tanto para encriptar como para desencriptar la información?",
    opciones: [
      "Cifrado Asimétrico",
      "Cifrado Simétrico",
      "Hashing (Funciones Resumen)",
      "Esteganografía"
    ],
    correcta: 1,
    explicacion: "En el cifrado simétrico (como AES o DES), emisor y receptor deben compartir de manera segura la misma clave secreta, a diferencia del asimétrico que usa un par de claves (pública y privada)."
  },
  {
    id: 5,
    pregunta: "Si un usuario pierde la contraseña con la que cifró un archivo de Excel importante, ¿qué método oficial de recuperación de datos proporciona Microsoft?",
    opciones: [
      "Enviar el archivo a soporte técnico de Microsoft con prueba de compra.",
      "Restaurar desde la carpeta oculta de claves de Windows.",
      "Utilizar la función de 'He olvidado mi contraseña' iniciando sesión en Office 365.",
      "Ninguno, Microsoft no proporciona herramientas para recuperar contraseñas perdidas de archivos cifrados."
    ],
    correcta: 3,
    explicacion: "Si pierdes u olvidas la contraseña de un archivo cifrado, la información no se puede recuperar. El cifrado AES es irreversible sin la clave correcta, y Microsoft no guarda puertas traseras."
  },
  {
    id: 6,
    pregunta: "En la protección de datos, la 'Seudonimización' y la 'Anonimización' son conceptos distintos. ¿Cuál de las siguientes es una característica de la Anonimización?",
    opciones: [
      "Permite reidentificar al sujeto de los datos si se posee información adicional externa.",
      "Es un proceso irreversible donde es imposible volver a identificar al individuo.",
      "Reemplaza el nombre de la persona por un número de empleado temporalmente.",
      "Es equivalente a cifrar los datos con clave simétrica."
    ],
    correcta: 1,
    explicacion: "La anonimización destruye irremediablemente cualquier forma de identificar al sujeto, sacando esos datos del ámbito de aplicación de las leyes de protección de datos. La seudonimización es reversible si se tiene la 'clave' adicional."
  },
  {
    id: 7,
    pregunta: "En un sistema de cifrado asimétrico (Clave pública/privada), si Alice quiere enviarle a Bob un archivo de Excel confidencial, ¿con qué clave debe cifrarlo Alice?",
    opciones: [
      "Con la clave privada de Alice.",
      "Con la clave privada de Bob.",
      "Con la clave pública de Bob.",
      "Con la clave pública de Alice."
    ],
    correcta: 2,
    explicacion: "Alice cifra el documento con la clave PÚBLICA de Bob. De este modo, el único que matemáticamente puede descifrarlo es el propio Bob utilizando su clave PRIVADA exclusiva."
  },
  {
    id: 8,
    pregunta: "¿Qué significa el término 'Cifrado de Extremo a Extremo' (E2EE) en la transmisión de información?",
    opciones: [
      "Que el proveedor del servicio guarda las claves en un extremo seguro de su base de datos.",
      "Que los datos solo están cifrados mientras viajan por internet, pero el servidor los lee al llegar.",
      "Que los datos se cifran en el dispositivo del emisor y solo se descifran en el dispositivo del receptor final, sin que el servidor intermediario pueda leerlos.",
      "Que el cableado físico utilizado para la transmisión está blindado electromagnéticamente."
    ],
    correcta: 2,
    explicacion: "El E2EE garantiza la privacidad total; las claves de descifrado solo existen en los dispositivos de los usuarios que se comunican, por lo que proveedores como WhatsApp o Microsoft no pueden leer el contenido."
  },
  {
    id: 9,
    pregunta: "¿Qué vulnerabilidad de seguridad existe al guardar un libro de Excel cifrado en el formato antiguo (.xls de Excel 97-2003)?",
    opciones: [
      "El archivo antiguo no admite ningún tipo de contraseña.",
      "Utiliza el algoritmo RC4, el cual hoy en día se considera débil y vulnerable a ataques rápidos de fuerza bruta.",
      "Los archivos .xls envían la contraseña en texto plano a los servidores de Microsoft.",
      "El formato .xls corrompe las macros si el archivo está cifrado."
    ],
    correcta: 1,
    explicacion: "El formato heredado utiliza RC4 (típicamente con clave de 40 bits), una tecnología obsoleta que los hackers modernos pueden descifrar en segundos utilizando software estándar."
  },
  {
    id: 10,
    pregunta: "En el ámbito de la seguridad informática, ¿a qué componente de la tríada CIA (Confidencialidad, Integridad, Disponibilidad) contribuye principalmente el Hashing de un archivo Excel?",
    opciones: [
      "Disponibilidad (Availability)",
      "Integridad (Integrity)",
      "Confidencialidad (Confidentiality)",
      "Redundancia (Redundancy)"
    ],
    correcta: 1,
    explicacion: "El hashing genera un 'resumen' único del archivo. Si alguien modifica aunque sea un carácter del archivo, el hash cambiará totalmente, lo que nos permite verificar que la información no fue alterada (Integridad)."
  },
  {
    id: 11,
    pregunta: "¿Cuál es un ataque informático común en el que el atacante utiliza diccionarios o prueba de manera automatizada todas las combinaciones posibles para descubrir la contraseña de un archivo de Excel?",
    opciones: [
      "Ataque Man-in-the-Middle (MitM)",
      "Ataque de Inyección SQL",
      "Ataque de Fuerza Bruta",
      "Phishing"
    ],
    correcta: 2,
    explicacion: "La fuerza bruta consiste en probar combinaciones sistemáticamente hasta dar con la correcta. Es por esto que se recomiendan contraseñas largas y complejas, para que este ataque sea computacionalmente inviable."
  },
  {
    id: 12,
    pregunta: "Dentro de Excel, la opción 'Proteger hoja' permite dejar ciertas celdas editables. ¿Qué paso previo es indispensable realizar sobre esas celdas específicas antes de activar la protección?",
    opciones: [
      "Cambiar el formato de la celda a texto.",
      "Ir a Formato de Celdas -> pestaña Proteger -> Desmarcar la casilla 'Bloqueada'.",
      "Ocultar las filas donde están esas celdas.",
      "Aplicar una macro de validación de datos."
    ],
    correcta: 1,
    explicacion: "Por defecto, todas las celdas en Excel tienen la propiedad 'Bloqueada' activada. Esta propiedad no hace nada hasta que se activa 'Proteger hoja'. Para permitir la edición, primero hay que desmarcar esa casilla en celdas específicas."
  },
  {
    id: 13,
    pregunta: "Según el paradigma de 'Protección de Datos desde el Diseño' (Privacy by Design), ¿cuándo deben incorporarse las medidas de seguridad y privacidad en un software?",
    opciones: [
      "Solamente cuando una auditoría revela vulnerabilidades.",
      "Al finalizar el desarrollo, justo antes de lanzar el producto al mercado.",
      "De manera reactiva, tras la primera filtración de datos registrada.",
      "De manera proactiva, desde las fases iniciales de diseño y arquitectura del sistema."
    ],
    correcta: 3,
    explicacion: "Este principio dicta que la privacidad no puede ser un parche o un 'añadido' de última hora, sino una característica fundamental integrada en el núcleo del sistema desde el día cero."
  },
  {
    id: 14,
    pregunta: "¿Qué estándar internacional proporciona los requisitos y un modelo para establecer, implementar, operar y mantener un Sistema de Gestión de Seguridad de la Información (SGSI)?",
    opciones: [
      "ISO 9001",
      "ISO/IEC 27001",
      "IEEE 802.11",
      "PCI-DSS"
    ],
    correcta: 1,
    explicacion: "La norma ISO/IEC 27001 es el estándar más conocido mundialmente para la seguridad de la información, permitiendo a las organizaciones gestionar de forma segura sus activos de datos."
  },
  {
    id: 15,
    pregunta: "¿Cuál de los siguientes escenarios describe mejor la técnica criptográfica de 'Esteganografía', distinta del cifrado clásico?",
    opciones: [
      "Convertir texto legible en caracteres ininteligibles mediante una clave.",
      "Ocultar la existencia misma de la información secreta, por ejemplo, dentro de los píxeles de una imagen normal.",
      "Comprimir los datos de Excel en un archivo ZIP protegido.",
      "Utilizar huellas dactilares para desbloquear un dispositivo."
    ],
    correcta: 1,
    explicacion: "Mientras el cifrado hace que el mensaje sea incomprensible, la esteganografía oculta que exista un mensaje secreto en primer lugar, disimulándolo dentro de un archivo aparentemente inocuo (imagen, audio, etc.)."
  },
  {
    id: 16,
    pregunta: "Al proteger un libro con la herramienta 'Information Rights Management' (IRM / Azure) en el entorno empresarial de Excel, ¿qué capacidad se puede restringir?",
    opciones: [
      "Evitar que el usuario imprima, copie, pegue o reenvíe el documento a externos.",
      "Cambiar el color de fondo de las celdas automáticamente.",
      "Evitar que la computadora se apague mientras Excel está abierto.",
      "Cifrar el disco duro completo donde se guarda el archivo."
    ],
    correcta: 0,
    explicacion: "IRM va más allá del simple cifrado de archivos; aplica políticas de gestión de derechos digitales (DRM) a nivel corporativo para controlar QUÉ puede hacer un usuario autenticado con los datos (ej: impedir capturas de pantalla o impresiones)."
  },
  {
    id: 17,
    pregunta: "¿Qué función criptográfica es estrictamente UNIDIRECCIONAL (no se puede revertir) y se usa frecuentemente para almacenar contraseñas de forma segura en bases de datos?",
    opciones: [
      "RSA",
      "AES-256",
      "Funciones Hash (como SHA-256)",
      "Triple DES"
    ],
    correcta: 2,
    explicacion: "Un algoritmo Hash convierte los datos en una cadena de longitud fija. Es imposible hacer la operación inversa para obtener la contraseña original. Los sistemas verifican si el hash de la contraseña ingresada coincide con el hash guardado."
  },
  {
    id: 18,
    pregunta: "¿Qué técnica consiste en almacenar la información dividida en múltiples ubicaciones físicas o servidores, de modo que un atacante que vulnere uno solo no pueda recomponer los datos?",
    opciones: [
      "Sharding o Fragmentación de datos",
      "Phishing",
      "Ransomware",
      "Tokenización"
    ],
    correcta: 0,
    explicacion: "La fragmentación separa los datos en piezas almacenadas en diferentes nodos. Es una técnica avanzada de arquitectura de protección de datos para mitigar el impacto en caso de brechas de seguridad."
  },
  {
    id: 19,
    pregunta: "Para cifrar todo el disco duro de una computadora con Windows (incluyendo todos los archivos de Excel dentro) para que nadie pueda leerlos si roban el disco, ¿qué herramienta nativa se utiliza?",
    opciones: [
      "Windows Defender Antivirus",
      "Microsoft BitLocker",
      "Excel Data Protector",
      "Windows Firewall"
    ],
    correcta: 1,
    explicacion: "BitLocker es la herramienta nativa de cifrado de disco completo de Windows. Utiliza AES para cifrar volúmenes enteros, protegiendo todos los datos del equipo a nivel de hardware/sistema operativo."
  },
  {
    id: 20,
    pregunta: "En una empresa que procesa datos financieros, ¿a qué categoría de 'Tipos de datos' pertenecen los números de tarjetas de crédito y registros médicos, requiriendo el mayor nivel de cifrado legalmente?",
    opciones: [
      "Datos Públicos",
      "Datos Desestructurados",
      "Datos Personales Sensibles (o de Categoría Especial)",
      "Datos de Telemetría"
    ],
    correcta: 2,
    explicacion: "Las leyes de protección de datos (como el RGPD o leyes locales) clasifican la información de salud, orientación, biométrica y financiera profunda como 'datos sensibles', exigiendo las medidas de seguridad y cifrado más estrictas."
  }
];

export default function App() {
  const [estado, setEstado] = useState('inicio'); // inicio, jugando, resultados
  const [indiceActual, setIndiceActual] = useState(0);
  const [opcionSeleccionada, setOpcionSeleccionada] = useState(null);
  const [respondido, setRespondido] = useState(false);
  const [puntuacion, setPuntuacion] = useState(0);
  const [historial, setHistorial] = useState([]);

  const iniciarTest = () => {
    setEstado('jugando');
    setIndiceActual(0);
    setPuntuacion(0);
    setHistorial([]);
    setOpcionSeleccionada(null);
    setRespondido(false);
  };

  const manejarSeleccion = (index) => {
    if (!respondido) {
      setOpcionSeleccionada(index);
    }
  };

  const confirmarRespuesta = () => {
    if (opcionSeleccionada === null) return;
    
    const preguntaActual = preguntas[indiceActual];
    const esCorrecta = opcionSeleccionada === preguntaActual.correcta;
    
    if (esCorrecta) {
      setPuntuacion(prev => prev + 1);
    }

    setHistorial([...historial, {
      pregunta: preguntaActual.pregunta,
      esCorrecta,
      respuestaUsuario: preguntaActual.opciones[opcionSeleccionada],
      respuestaCorrecta: preguntaActual.opciones[preguntaActual.correcta]
    }]);

    setRespondido(true);
  };

  const siguientePregunta = () => {
    if (indiceActual + 1 < preguntas.length) {
      setIndiceActual(prev => prev + 1);
      setOpcionSeleccionada(null);
      setRespondido(false);
    } else {
      setEstado('resultados');
    }
  };

  // --- COMPONENTE: PANTALLA DE INICIO ---
  if (estado === 'inicio') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden text-center">
          <div className="bg-indigo-600 p-8 text-white">
            <div className="flex justify-center mb-4">
              <ShieldCheck size={64} className="text-indigo-200" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Simulador Experto: Seguridad Informática</h1>
            <p className="text-indigo-100">Cifrado de datos en Excel y Protección de la Información</p>
          </div>
          <div className="p-8">
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Instrucciones del Test</h2>
            <ul className="text-left text-slate-600 mb-8 space-y-3">
              <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0" /> Contiene 20 preguntas avanzadas de selección múltiple.</li>
              <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0" /> Una vez confirmada tu respuesta, recibirás retroalimentación detallada.</li>
              <li className="flex items-start"><CheckCircle2 className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0" /> Temas: Criptografía, normativas de protección de datos, y cifrado nativo en Microsoft Excel.</li>
            </ul>
            <button 
              onClick={iniciarTest}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl transition duration-300 flex items-center justify-center text-lg shadow-lg hover:shadow-indigo-500/30"
            >
              Comenzar Evaluación
              <ChevronRight className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- COMPONENTE: PANTALLA DE RESULTADOS ---
  if (estado === 'resultados') {
    const porcentaje = Math.round((puntuacion / preguntas.length) * 100);
    let mensaje = "";
    if (porcentaje >= 90) mensaje = "¡Nivel Experto! Dominas la seguridad de datos.";
    else if (porcentaje >= 70) mensaje = "¡Muy buen trabajo! Tienes bases sólidas.";
    else if (porcentaje >= 50) mensaje = "Aprobado, pero hay áreas de mejora.";
    else mensaje = "Necesitas repasar los conceptos de seguridad.";

    return (
      <div className="min-h-screen bg-slate-50 py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 text-center border-t-8 border-indigo-600">
            <Award className="w-20 h-20 mx-auto text-indigo-500 mb-4" />
            <h1 className="text-4xl font-bold text-slate-800 mb-2">Test Finalizado</h1>
            <p className="text-lg text-slate-600 mb-6">{mensaje}</p>
            
            <div className="flex justify-center items-center mb-8">
              <div className="relative w-40 h-40">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path className="text-slate-200" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                  <path className={`${porcentaje >= 70 ? 'text-green-500' : porcentaje >= 50 ? 'text-yellow-500' : 'text-red-500'}`}
                    strokeDasharray={`${porcentaje}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-slate-800">{porcentaje}%</span>
                </div>
              </div>
            </div>
            <p className="text-xl font-medium text-slate-700">Aciertos: {puntuacion} de {preguntas.length}</p>
            
            <button 
              onClick={iniciarTest}
              className="mt-8 bg-indigo-100 hover:bg-indigo-200 text-indigo-800 font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center mx-auto"
            >
              <RefreshCw className="mr-2 w-5 h-5" /> Repetir Test
            </button>
          </div>

          <h3 className="text-2xl font-bold text-slate-800 mb-6">Revisión de Respuestas</h3>
          <div className="space-y-4">
            {historial.map((item, idx) => (
              <div key={idx} className={`p-6 rounded-xl border-l-4 shadow-sm bg-white ${item.esCorrecta ? 'border-green-500' : 'border-red-500'}`}>
                <div className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    {item.esCorrecta 
                      ? <CheckCircle2 className="text-green-500 w-6 h-6" /> 
                      : <XCircle className="text-red-500 w-6 h-6" />
                    }
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2">{idx + 1}. {item.pregunta}</h4>
                    <p className={`text-sm mb-1 ${item.esCorrecta ? 'text-green-700' : 'text-red-600 line-through'}`}>
                      Tu respuesta: {item.respuestaUsuario}
                    </p>
                    {!item.esCorrecta && (
                      <p className="text-sm text-green-700 font-medium">
                        Respuesta correcta: {item.respuestaCorrecta}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- COMPONENTE: PANTALLA DE JUEGO ---
  const preguntaActual = preguntas[indiceActual];
  const progreso = ((indiceActual) / preguntas.length) * 100;

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 flex flex-col">
      <div className="max-w-3xl w-full mx-auto flex-grow flex flex-col">
        
        {/* Header y Progreso */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center text-indigo-700 font-semibold">
              <Lock className="w-5 h-5 mr-2" />
              Módulo de Seguridad
            </div>
            <span className="text-slate-500 font-medium">Pregunta {indiceActual + 1} de {preguntas.length}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progreso}%` }}></div>
          </div>
        </div>

        {/* Tarjeta de Pregunta */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 flex-grow flex flex-col">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8 leading-tight">
            {preguntaActual.pregunta}
          </h2>

          <div className="space-y-4 mb-8 flex-grow">
            {preguntaActual.opciones.map((opcion, index) => {
              
              // Determinar estilos de las opciones dependiendo del estado (respondido o no)
              let estiloOpcion = "border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 text-slate-700";
              let icono = null;

              if (respondido) {
                if (index === preguntaActual.correcta) {
                  estiloOpcion = "border-green-500 bg-green-50 text-green-800 font-medium";
                  icono = <CheckCircle2 className="text-green-500 w-6 h-6 ml-auto" />;
                } else if (index === opcionSeleccionada) {
                  estiloOpcion = "border-red-500 bg-red-50 text-red-800";
                  icono = <XCircle className="text-red-500 w-6 h-6 ml-auto" />;
                } else {
                  estiloOpcion = "border-slate-200 opacity-50";
                }
              } else if (index === opcionSeleccionada) {
                estiloOpcion = "border-indigo-600 bg-indigo-50 text-indigo-800 font-medium shadow-md ring-2 ring-indigo-200";
              }

              return (
                <button
                  key={index}
                  onClick={() => manejarSeleccion(index)}
                  disabled={respondido}
                  className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 flex items-center text-lg ${estiloOpcion} ${!respondido && 'cursor-pointer'}`}
                >
                  <span className="mr-4 flex items-center justify-center w-8 h-8 rounded-full border border-current text-sm font-bold flex-shrink-0">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-grow">{opcion}</span>
                  {icono}
                </button>
              );
            })}
          </div>

          {/* Área de Feedback */}
          {respondido && (
            <div className={`p-5 rounded-xl mb-8 flex items-start ${opcionSeleccionada === preguntaActual.correcta ? 'bg-green-100' : 'bg-slate-100'}`}>
              <BookOpen className={`w-6 h-6 mr-3 flex-shrink-0 mt-0.5 ${opcionSeleccionada === preguntaActual.correcta ? 'text-green-600' : 'text-indigo-600'}`} />
              <div>
                <h4 className={`font-bold mb-1 ${opcionSeleccionada === preguntaActual.correcta ? 'text-green-800' : 'text-slate-800'}`}>
                  {opcionSeleccionada === preguntaActual.correcta ? '¡Respuesta Correcta!' : 'Explicación:'}
                </h4>
                <p className="text-slate-700">{preguntaActual.explicacion}</p>
              </div>
            </div>
          )}

          {/* Controles del pie */}
          <div className="mt-auto border-t border-slate-100 pt-6">
            {!respondido ? (
              <button
                onClick={confirmarRespuesta}
                disabled={opcionSeleccionada === null}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                  opcionSeleccionada !== null 
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-indigo-500/30' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                Confirmar Respuesta
              </button>
            ) : (
              <button
                onClick={siguientePregunta}
                className="w-full py-4 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold text-lg transition-all shadow-lg flex justify-center items-center"
              >
                {indiceActual + 1 === preguntas.length ? 'Ver Resultados Finales' : 'Siguiente Pregunta'}
                <ChevronRight className="ml-2" />
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}