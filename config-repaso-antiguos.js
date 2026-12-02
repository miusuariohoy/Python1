/* ============================================================
   CONFIGURACIÓN DEL REPASO PARA ALUMNOS ANTIGUOS
   ------------------------------------------------------------
   Página única: temas + ejercitación + evaluación con clave.
   Se carga después de config.js y antes de app.js.
   ============================================================ */

window.CONFIG.EXAMEN = {
    id: 'repaso-antiguos',
    titulo: 'Evaluación de repaso · Algoritmos, programas y PSeInt',
    materia: 'Programación'
};

/* Clave de acceso propia de esta evaluación. */
window.CONFIG.CLAVE_ACCESO = 'R3P4S2026A';

/* 12 opción múltiple (incluye 4 de Verdadero/Falso) a 0,5 puntos = 6. */
window.CONFIG.PUNTOS_POR_MC = 0.5;

/* Las 8 salidas son 0,5 puntos (valor fijo de app.js) = 4. Sin parte C. */
window.CONFIG.EJERCICIOS = {};
