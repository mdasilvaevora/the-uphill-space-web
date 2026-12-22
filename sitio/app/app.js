// Prueba interactiva de The Uphill Space App, con datos de ejemplo.
// Usa los mismos componentes que la app (ds.js y ds.css). No guarda ni envía nada.
(() => {
  const h = React.createElement;
  const { useState, useRef, useEffect } = React;
  const U = window.UphillSpaceApp;

  const HOY = '2027-01-18';
  const PROGRAMA = 'Fuerza B1';

  // [nombre, series, reps, kg, descanso en segundos, extras]. Un grupo de dos se alterna.
  const SEMANA = [
    {
      nombre: 'Sesión 1 · Máximo tren inferior',
      nota: 'Hoy manda el RPE. Si la última serie de front squat te queda fácil, subí la carga y anotalo.',
      grupos: [
        [['Front squat', 4, 3, 100, 180, {
          video: true, rpe: true, ultima: { fecha: '11 ene', series: [[3, 90, 7], [3, 95, 7], [3, 95, 8], [3, 97.5, 8]] },
          devolucion: 'Bien ahí. La próxima arrancamos en 102,5 y mantené los codos altos al salir de abajo.',
        }]],
        [['Clean pull desde el piso', 4, 3, 90, 120, { nota: 'Marcá cada posición y controlá la bajada.' }]],
        [['Prensa a una pierna', 3, 8, 70, null, {}], ['Curl de isquios', 3, 10, 40, 90, {}]],
        [['Elevación de gemelos', 3, 12, 60, 60, {}]],
      ],
    },
    {
      nombre: 'Sesión 2 · Tren superior',
      nota: 'Acá buscamos volumen. Llegá cerca del fallo, con control en todo el recorrido.',
      grupos: [
        [['Press inclinado con mancuernas', 4, 8, 26, 120, { rpe: true }]],
        [['Fondos con lastre', 3, 8, 10, 120, {}]],
        [['Jalón al pecho', 3, 10, 55, null, {}], ['Aperturas en polea', 3, 12, 15, 90, {}]],
        [['Elevaciones laterales', 3, 12, 8, null, {}], ['Extensión de tríceps', 3, 12, 20, 60, {}]],
      ],
    },
    {
      nombre: 'Sesión 3 · Dinámico tren inferior',
      nota: 'Todo rápido y prolijo. Si la barra se pone lenta, cortá la serie ahí.',
      grupos: [
        [['Hang power clean', 5, 2, 65, 120, { rpe: true }]],
        [['Swing con kettlebell', 3, 10, 24, null, {}], ['Salto al cajón', 3, 4, null, 90, { nota: 'Caída suave. Bajá del cajón con un paso.' }]],
        [['Sentadilla lateral', 3, 8, 16, 90, {}]],
        [['Extensión de cuádriceps', 3, 12, 45, null, {}], ['Plancha Copenhague', 3, 8, null, 60, {}]],
      ],
    },
    {
      nombre: 'Sesión 4 · Máximo tren superior',
      nota: 'Tomate los descansos completos en los dos primeros ejercicios.',
      grupos: [
        [['Press de banca agarre cerrado', 4, 3, 80, 180, { rpe: true }]],
        [['Dominadas con lastre', 4, 4, 15, 150, { rpe: true }]],
        [['Remo con barra', 3, 8, 60, 90, {}]],
        [['Press Arnold', 3, 10, 14, null, {}], ['Curl de bíceps', 3, 10, 12, 60, {}]],
      ],
    },
  ];

  const num = (n) => String(n).replace('.', ',');
  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const fechaDe = (i) => new Date(Date.UTC(2027, 0, 11 + i)).toISOString().slice(0, 10);
  const fechaLarga = (f) => DIAS[new Date(f + 'T00:00:00Z').getUTCDay()] + ' · ' + Number(f.slice(8)) + ' ene 2027';
  const LUGAR = { 0: 0, 1: 1, 2: 2, 4: 3 }; // lunes, martes, miércoles y viernes

  const armar = (sesion, hecha) => {
    let n = 0;
    return sesion.grupos.map((g, gi) => g.map(([nombre, s, reps, kg, descanso, extra], i) => ({
      n: ++n, nombre, s, reps, kg, descanso, ...extra,
      letra: String.fromCharCode(65 + gi) + (g.length > 1 ? i + 1 : ''),
      modo: 'reps' + (kg == null ? '' : '-carga') + (extra.rpe ? '-rpe' : ''),
      comentario: '',
      series: Array.from({ length: s }, () => ({ reps: String(reps), carga: kg == null ? '' : num(kg), rpe: hecha && extra.rpe ? '8' : '', estado: hecha ? 'ok' : 'por' })),
    })));
  };

  const inicial = {};
  for (let i = 0; i < 21; i++) {
    const s = SEMANA[LUGAR[i % 7]];
    const hecha = i < 7;
    if (s) inicial[fechaDe(i)] = { nombre: s.nombre, nota: s.nota, grupos: armar(s, hecha), completada: hecha };
  }

  const lista = (sesion) => sesion.grupos.flat();
  const contar = (ejs) => {
    const series = ejs.flatMap((e) => e.series);
    return { total: series.length, hechas: series.filter((x) => x.estado === 'ok').length };
  };

  function Video({ nombre }) {
    const [ver, setVer] = useState(false);
    return h('button', { type: 'button', className: 'video', onClick: () => setVer(!ver), 'aria-label': (ver ? 'Cerrar' : 'Ver') + ' video: ' + nombre },
      ver ? h('video', { src: '../vid/sentadilla.mp4', autoPlay: true, muted: true, loop: true, playsInline: true })
        : [h('img', { key: 'img', src: 'frontal.jpg', alt: '' }), h('i', { key: 'i', 'aria-hidden': true }, '▶')]);
  }

  const Nota = ({ texto }) => h('div', { className: 'nota' }, h(U.MetaLabel, null, 'Nota del coach'), h('p', null, texto));

  function Ejercicio({ e, cambiar }) {
    const { hechas, total } = contar([e]);
    const completo = hechas === total;
    const serie = (i, parche) => cambiar({ series: e.series.map((x, j) => (j === i ? { ...x, ...parche } : x)) });
    const texto = { texto: '×', tipo: 'separador' };
    const partes = [{ texto: String(e.s), tipo: 'numero' }, texto, { texto: String(e.reps), tipo: 'numero' }];
    if (e.kg != null) partes.push({ texto: '·', tipo: 'separador' }, { texto: num(e.kg) + ' kg', tipo: 'numero' });
    const frase = `${e.s} series de ${e.reps} repeticiones` + (e.kg != null ? `, con ${num(e.kg)} kg` : '');
    return h(U.EjercicioCard, { n: e.n, letra: e.letra, nombre: e.nombre, completo },
      e.video && h(Video, { nombre: e.nombre }),
      e.nota && h(Nota, { texto: e.nota }),
      h(U.LineaDosis, { partes, frase }),
      h('div', { className: 'filas' },
        h(U.FilaSerie, { n: 0, cabecera: true, modo: e.modo }),
        e.series.map((x, i) => h(U.FilaSerie, {
          key: i, n: i + 1, modo: e.modo, reps: x.reps, carga: x.carga, rpe: x.rpe, estado: x.estado,
          onCambio: (campo, valor) => serie(i, { [campo]: valor }),
          onConfirmar: () => serie(i, { estado: x.estado === 'ok' ? 'por' : 'ok' }),
        }))),
      e.descanso && h('span', { className: 'chico' }, 'Descanso ' + e.descanso + ' s'),
      h(U.Textarea, { variant: 'flat', rows: 1, value: e.comentario, placeholder: 'Contame cómo te fue', 'aria-label': 'Comentario de ' + e.nombre, onChange: (ev) => cambiar({ comentario: ev.target.value }) }),
      completo && e.devolucion && h(U.ComentarioCoach, { texto: e.devolucion }),
      e.ultima && !completo && h(U.UltimaVez, { fecha: e.ultima.fecha, series: e.ultima.series.map(([reps, c, rpe]) => ({ reps, carga: num(c), rpe })) }));
  }

  function Sesion({ sesion, fecha, cambiar, volver, terminar }) {
    const { hechas, total } = contar(lista(sesion));
    const cambiarEj = (n) => (parche) => cambiar({ grupos: sesion.grupos.map((g) => g.map((e) => (e.n === n ? { ...e, ...parche } : e))) });
    return h(React.Fragment, null,
      h(U.ResumenProgreso, { hechas, total, onVolver: volver }),
      h('main', { className: 'scroll' }, h('div', { className: 'pila' },
        h('div', null, h('h1', { style: { fontSize: 20, fontWeight: 700, lineHeight: 1.2 } }, sesion.nombre), h('span', { className: 'chico' }, fechaLarga(fecha))),
        h(Nota, { texto: sesion.nota }),
        sesion.grupos.map((g, i) => {
          const tarjetas = g.map((e) => h(Ejercicio, { key: e.n, e, cambiar: cambiarEj(e.n) }));
          return g.length > 1 ? h(U.GrupoSuperserie, { key: i, letra: String.fromCharCode(65 + i) }, tarjetas) : tarjetas;
        }),
        h('span', { className: 'chico' }, hechas < total ? `${hechas} de ${total} series cargadas. Las que falten quedan como no hechas.` : `${total} de ${total} series cargadas.`),
        h(U.Button, { variant: sesion.completada ? 'secondary' : 'primary', size: 'lg', className: 'w-full', onClick: terminar }, sesion.completada ? 'reabrir' : 'marcar completada'))));
  }

  function Hoy({ sesiones, dia, elegir, abrir }) {
    const dias = Array.from({ length: 21 }, (_, i) => {
      const fecha = fechaDe(i), s = sesiones[fecha];
      return { fecha, estado: s && (s.completada ? 'completada' : 'planificada') };
    });
    const s = sesiones[dia];
    return h(React.Fragment, null,
      h('div', { className: 'tira' }, h(U.TiraSemanal, { nombre: '', dias, seleccionada: dia, hoy: HOY, onSeleccionar: elegir, derecha: h('span') })),
      h('main', { className: 'scroll' }, h('div', { className: 'pila' },
        !s ? h(U.Card, null, h('span', { className: 'chico' }, 'Día libre. Elegí otro día de la semana para ver su sesión.'))
          : h('section', { className: 'tarjeta' },
            h('div', { className: 'foto' }, h('img', { src: 'roca.jpg', alt: '' }), h('div', null, h('b', null, PROGRAMA), h('span', null, fechaLarga(dia)))),
            h('div', { className: 'lista' },
              h('header', null, s.nombre, h('span', { className: s.completada ? 'completada' : '' }, s.completada ? '✓ completada' : '· planificada')),
              s.grupos.map((g) => g.map((e) => h('p', { key: e.n, className: g.length > 1 ? 'par' : '' }, h('b', null, e.letra), e.nombre)))),
            h('div', { style: { padding: '2px 16px 14px' } }, h(U.Button, { variant: 'primary', size: 'lg', className: 'w-full', onClick: abrir },
              s.completada ? 'ver sesión' : contar(lista(s)).hechas ? 'seguir' : 'empezar'))))));
  }

  function App() {
    const [sesiones, setSesiones] = useState(inicial);
    const [dia, setDia] = useState(HOY);
    const [abierta, setAbierta] = useState(false);
    const [aviso, setAviso] = useState('');
    const cerrarAviso = useRef(() => setAviso('')).current;
    const cambiar = (parche) => setSesiones((t) => ({ ...t, [dia]: { ...t[dia], ...parche } }));
    const terminar = () => {
      const completada = !sesiones[dia].completada;
      cambiar({ completada });
      if (completada) setAbierta(false);
      setAviso(completada ? 'Sesión completada' : 'Sesión reabierta');
    };
    // Escape cierra la prueba cuando está dentro del sitio.
    useEffect(() => {
      const tecla = (e) => e.key === 'Escape' && parent !== window && parent.postMessage('cerrar-prueba', location.origin);
      addEventListener('keydown', tecla);
      return () => removeEventListener('keydown', tecla);
    }, []);
    return h(React.Fragment, null,
      abierta ? h(Sesion, { sesion: sesiones[dia], fecha: dia, cambiar, terminar, volver: () => setAbierta(false) })
        : h(Hoy, { sesiones, dia, elegir: setDia, abrir: () => setAbierta(true) }),
      aviso && h(U.Toast, { duracion: 3000, onClose: cerrarAviso }, aviso));
  }

  ReactDOM.createRoot(document.getElementById('app')).render(h(App));
})();
