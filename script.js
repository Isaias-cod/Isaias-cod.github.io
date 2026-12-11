/* ==========================================================================
   CONECTA EMPLEO - LÓGICA INTERACTIVA UNIFICADA (script.js)
   ========================================================================== */

/* --------------------------------------------------------------------------
   MÓDULO INTERFAZ 1: ESTUDIANTES Y RECIÉN EGRESADOS (index.html)
   -------------------------------------------------------------------------- */
function irAPaso(numPaso) {
  document.querySelectorAll('.step-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.step-pill').forEach(pill => pill.classList.remove('active'));
  const panel = document.getElementById('step-' + numPaso);
  const pill = document.getElementById('pill-' + numPaso);
  if (panel && pill) {
    panel.classList.add('active');
    pill.classList.add('active');
  }
}

function simularImportacionCV() {
  const fb = document.getElementById('cvFeedback');
  if (fb) {
    fb.style.display = 'block';
    fb.textContent = '✓ CV importado: se detectó "Ingeniería de Sistemas", distrito "San Isidro" y disponibilidad "30h".';
  }
  irAPaso(2);
}

function guardarPerfil() {
  const carrera = document.getElementById('inputCarrera').value;
  const distrito = document.getElementById('inputDistrito').value;
  const disp = document.getElementById('inputDisponibilidad').value.split(' ')[0];
  document.getElementById('resumenPreferencias').textContent = `${carrera} • ${distrito} • ${disp}`;
  const fb = document.getElementById('cvFeedback');
  if (fb) {
    fb.style.display = 'block';
    fb.textContent = '✓ Perfil actualizado. Tus recomendaciones se han recalibrado.';
  }
}

function filtrarOfertas(tag, btn) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.offer-card').forEach(card => {
    if (tag === 'todas' || card.dataset.tags.includes(tag)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

function toggleExplicacion(id) {
  const box = document.getElementById(id);
  if (box) {
    box.style.display = box.style.display === 'block' ? 'none' : 'block';
  }
}

let ultimaOfertaOculta = null;
function ocultarOferta(id) {
  ultimaOfertaOculta = document.getElementById(id);
  if (ultimaOfertaOculta) {
    ultimaOfertaOculta.style.display = 'none';
  }
  const undoBar = document.getElementById('undoBar');
  if (undoBar) {
    undoBar.style.display = 'flex';
  }
}

function deshacerOcultar() {
  if (ultimaOfertaOculta) {
    ultimaOfertaOculta.style.display = 'block';
    ultimaOfertaOculta = null;
  }
  const undoBar = document.getElementById('undoBar');
  if (undoBar) {
    undoBar.style.display = 'none';
  }
}

function abrirModalPreferencias() {
  const modal = document.getElementById('modalPreferencias');
  if (modal) {
    modal.style.display = 'flex';
  }
}

function cerrarModalPreferencias() {
  const modal = document.getElementById('modalPreferencias');
  if (modal) {
    modal.style.display = 'none';
  }
}

function aplicarPreferencias() {
  const c = document.getElementById('prefCarrera').value;
  const d = document.getElementById('prefDistrito').value;
  const h = document.getElementById('prefHorario').value;
  document.getElementById('resumenPreferencias').textContent = `${c} • ${d} • ${h}`;
  cerrarModalPreferencias();
}

function postularOferta(titulo) {
  alert(`¡Postulación enviada a "${titulo}"! Puedes hacer seguimiento en la pestaña Modo Accesible.`);
}

function iniciarCurso(curso) {
  alert(`Abriendo módulo de aprendizaje: "${curso}".`);
}

/* --------------------------------------------------------------------------
   MÓDULO INTERFAZ 2: PROFESIONALES Y CAMBIO DE SECTOR (interfaz2.html)
   -------------------------------------------------------------------------- */
function marcarExperienciaEquivalente() {
  const contador = document.getElementById('contadorRequisitos');
  const estado = document.getElementById('req-5-estado');
  if (contador && estado) {
    contador.textContent = 'Cumples 5 de 5 requisitos clave';
    estado.textContent = 'Cumplido (Equivalencia)';
  }
}

function postularConVerificacion() {
  alert('Postulación enviada con resumen de requisitos verificados.');
}

function toggleCalculoIA() {
  const box = document.getElementById('explicacionCalculo');
  if (box) {
    box.style.display = box.style.display === 'block' ? 'none' : 'block';
  }
}

function descartarSector(id) {
  const card = document.getElementById(id);
  if (card) {
    card.style.display = 'none';
  }
}

function abrirModalPerfil() {
  const modal = document.getElementById('modalCorregirPerfil');
  if (modal) {
    modal.style.display = 'flex';
  }
}

function cerrarModalPerfil() {
  const modal = document.getElementById('modalCorregirPerfil');
  if (modal) {
    modal.style.display = 'none';
  }
}

function guardarCorreccionPerfil() {
  const nuevasSkills = document.getElementById('inputSkills').value;
  document.getElementById('skillsActualesText').textContent = nuevasSkills;
  cerrarModalPerfil();
  alert('Perfil actualizado. Las estimaciones de compatibilidad se han ajustado a tus habilidades corregidas.');
}

function explorarVacantesSector(sector) {
  alert(`Filtrando vacantes compatibles en el sector: ${sector}.`);
}

function postularComparador(oferta) {
  alert(`Iniciando postulación directa para: ${oferta}.`);
}

function resaltarMejorOpcion() {
  const filas = document.querySelectorAll('#tablaComparador tbody tr');
  filas.forEach(tr => {
    if (tr.children[1]) {
      tr.children[1].style.fontWeight = '700';
    }
  });
  alert('Se ha destacado la Oferta A por su equilibrio entre modalidad híbrida, ubicación y crecimiento a corto plazo.');
}

/* --------------------------------------------------------------------------
   MÓDULO INTERFAZ 3: MODO ACCESIBLE Y GUIADO (interfaz3.html)
   -------------------------------------------------------------------------- */
function toggleLetraGrande() {
  document.body.classList.toggle('large-text');
}

function toggleAltoContraste() {
  document.body.classList.toggle('high-contrast');
}

function hablarTexto(texto) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const mensaje = new SpeechSynthesisUtterance(texto);
    mensaje.lang = 'es-ES';
    mensaje.rate = 0.95;
    window.speechSynthesis.speak(mensaje);
  } else {
    alert('Lectura en voz alta: ' + texto);
  }
}

function leerPaginaEnVozAlta() {
  hablarTexto('Bienvenido a Conecta Empleo en modo accesible. Tienes 2 postulaciones en curso y 2 ofertas guardadas próximas a vencer. También puedes usar el asistente para explicar palabras difíciles.');
}

let preguntaActual = '';
const diccionarioSencillo = {
  '¿Qué significa modalidad híbrida?': 'Significa que algunos días de la semana trabajas desde tu casa usando internet y otros días vas presencialmente a la oficina.',
  '¿Qué es sueldo bruto vs neto?': 'El sueldo bruto es el monto total antes de descuentos. El sueldo neto es el dinero exacto que recibirás en tu cuenta bancaria después de los descuentos de ley.',
  '¿Qué son habilidades blandas?': 'Son tus cualidades personales para trabajar bien con otros, como la puntualidad, la buena comunicación, la paciencia y el trabajo en equipo.'
};

function prepararPregunta(texto) {
  const input = document.getElementById('preguntaUsuario');
  if (input) {
    input.value = texto;
    iniciarConfirmacion();
  }
}

function simularVoz() {
  const ejemploVoz = '¿Qué es sueldo bruto vs neto?';
  const input = document.getElementById('preguntaUsuario');
  if (input) {
    input.value = ejemploVoz;
    iniciarConfirmacion();
  }
}

function iniciarConfirmacion() {
  const input = document.getElementById('preguntaUsuario');
  if (!input) return;
  const valor = input.value.trim();
  if (!valor) {
    alert('Por favor escribe una pregunta o elige uno de los ejemplos.');
    return;
  }
  preguntaActual = valor;
  document.getElementById('answerBox').style.display = 'none';
  document.getElementById('textoConfirmacion').textContent = `Entendí que quieres saber: "${preguntaActual}". ¿Es correcto?`;
  document.getElementById('confirmBox').style.display = 'block';
}

function mostrarRespuestaConfirmada() {
  document.getElementById('confirmBox').style.display = 'none';
  const respuesta = diccionarioSencillo[preguntaActual] ||
    `En palabras sencillas, "${preguntaActual}" se refiere a una condición del puesto de trabajo. Te recomendamos revisar los requisitos básicos antes de postular.`;
  document.getElementById('textoRespuesta').textContent = respuesta;
  document.getElementById('answerBox').style.display = 'block';
}

function corregirPregunta() {
  document.getElementById('confirmBox').style.display = 'none';
  const input = document.getElementById('preguntaUsuario');
  if (input) {
    input.focus();
    input.select();
  }
}

function leerRespuesta() {
  const texto = document.getElementById('textoRespuesta').textContent;
  hablarTexto(texto);
}

function prefieroHacerloYoMismo() {
  const sec = document.getElementById('seccionAsistente');
  if (sec) {
    sec.innerHTML = `
      <div class="a11y-section-top">
        <p><strong>Asistente ocultado.</strong> Estás navegando por tu cuenta sin ayuda automática.</p>
        <button type="button" class="btn-control" onclick="location.reload()">Volver a mostrar asistente</button>
      </div>
    `;
  }
}

function activarRecordatorio(oferta) {
  alert(`Recordatorio activado: Te avisaremos mañana sobre "${oferta}".`);
}

function postularGuardada(oferta) {
  alert(`¡Listo! Tu postulación para "${oferta}" ha sido enviada.`);
}
