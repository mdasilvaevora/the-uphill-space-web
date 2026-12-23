// Prueba interactiva de The Uphill Space App, con datos de ejemplo.
// Usa los mismos componentes que la app (ds.js y ds.css). No guarda ni envía nada.
(() => {
  const h = React.createElement;
  const { useState, useRef, useEffect } = React;
  const U = window.UphillSpaceApp;

  const HOY = '2027-01-20';
  const PROGRAMA = 'Verano B1';

  // Cada bloque es [título, ejercicios]. Cada ejercicio es [nombre, series, reps, extras].
  // extras: kg (uno, o uno por serie), seg, rpe, descanso en segundos, nota, filmar, ultima y devolucion.
  // Las cargas son inventadas.
  const SEMANA = [
    {
      nombre: 'Sesión 1 · HSPU + Full Body Strength',
      bloques: [
        ['Activación', [
          ['Inchworms', 2, 5, {}],
          ['Hollow Rock', 2, 8, {}],
          ['Pike Push Up', 2, 5, {}],
        ]],
        ['HSPU', [
          ['Box Handstand Plate Walk', 3, null, { seg: 25, descanso: 60, nota: 'Es una activación, busca llevar la cadera hacia la línea de las manos.' }],
          ['Strict Handstand Push Up', 5, 3, { rpe: 6, descanso: 120, nota: 'Series cortas: dejá en reserva la mitad de las reps que podrías hacer (si podés 6, hacé 3). Nunca al fallo: la idea es acumular reps limpias, no llegar al máximo.' }],
          ['Wall Facing Handstand Hold', 5, null, { seg: 30, filmar: true }],
        ]],
        ['Fuerza secundaria', [
          ['Barbell Seal Row', 4, '6–15', { kg: 40, rpe: '8–10' }],
          ['Offset Barbell Single Leg Deadlift', 4, 8, { kg: 35, rpe: 7 }],
        ]],
        ['Accesorios', [
          ['Barbell Skullcrusher', 4, 12, { kg: 25, rpe: 8 }],
          ['Dumbbell Lateral Flexion', 3, 8, { kg: 18, rpe: 7 }],
        ]],
      ],
    },
    {
      nombre: 'Sesión 2 · Clean & Jerk + Full Body Strength',
      bloques: [
        ['Core', [
          ['Feet Elevated Stir The Pot', 2, 6, {}],
          ['Good Morning', 2, 8, { kg: 20, nota: 'Liviano: es activación de cadena posterior.' }],
        ]],
        ['Pliometría', [
          ['Single Leg Broad Jump', 3, 3, { descanso: 90, nota: 'No es entrada en calor: es un estímulo en sí mismo. Saltos simples al máximo, con un aterrizaje firme en una pierna.' }],
          ['Depth Jump', 4, 3, { descanso: 120, nota: 'Cajón de 30–40 cm. Caé y rebotá lo más rápido y alto que puedas: el contacto con el piso tiene que ser cortísimo. Si el rebote se pone lento, cortá la serie.' }],
        ]],
        ['Oly', [
          ['Clean & Jerk', 5, 2, {
            kg: [45, 50, 55, 55, 60], rpe: 7, descanso: 150,
            nota: 'Cada rep es 1 clean + 1 jerk. Subí la carga serie a serie (rampa). Priorizá la técnica: filmá la última serie.',
            ultima: { fecha: '13 ene', series: [[2, 40, 5], [2, 45, 6], [2, 50, 6], [2, 50, 6], [2, 52.5, 6]] },
            devolucion: 'Bien ahí. La próxima arrancá en 47,5 y mantené el mismo ritmo de subida.',
          }],
        ]],
        ['Fuerza principal', [
          ['Barbell Front Rack Reverse Lunge', 4, 6, { kg: 35, rpe: 7, descanso: 120, devolucion: 'Bien ahí. La próxima subí a 37,5.' }],
          ['Weighted Chin Up', 4, '4–12', { kg: [7.5, 7.5, 0, 0], rpe: '8–10', descanso: 150, nota: 'Las 2 primeras series con lastre y pesadas (RPE 8). Las 2 últimas sin lastre y al fallo: si pasás las reps marcadas, anotá las que hiciste.' }],
        ]],
        ['Fuerza secundaria', [
          ['Seated Barbell Calf Raise', 3, 10, { seg: 3, kg: 40, rpe: 8, descanso: 60 }],
          ['Pull Up Lock Off Leg Raises', 4, 6, { rpe: 7, descanso: 60 }],
        ]],
      ],
    },
    {
      nombre: 'Sesión 3 · Upper Body Hypertrophy',
      bloques: [
        ['Fuerza / hipertrofia', [
          ['Incline Dumbbell Bench Press', 4, 10, { kg: 24, rpe: 8, descanso: 90 }],
          ['Cable Lat Pulldown Supinated Grip', 4, 10, { kg: 50, rpe: 8, descanso: 90 }],
          ['Weighted Push Up', 4, 10, { kg: 12.5, rpe: 8, descanso: 90 }],
          ['Bent Over Dumbbell Rear Delt Fly', 4, 15, { kg: 8, rpe: 8, descanso: 60 }],
          ['Chest Supported Dumbbell Lateral Raises', 4, 15, { kg: 7, rpe: 8, descanso: 60 }],
          ['Back to Wall Barbell Biceps Curl', 4, 12, { kg: 22.5, rpe: 8, descanso: 60 }],
        ]],
        ['Core', [
          ['Single Arm Barbell Farmer Carry', 3, null, { seg: 35, kg: 30, rpe: 7, descanso: 60 }],
        ]],
      ],
    },
  ];

  // Video de YouTube de cada ejercicio, el mismo que tiene en la app.
  const VIDEOS = {
    'Inchworms': '0HFXsIMKqUg',
    'Hollow Rock': 'p7j02V1fIzU',
    'Pike Push Up': 'vmpXeWlnHFo',
    'Box Handstand Plate Walk': '36U8xoMrcKQ',
    'Strict Handstand Push Up': '0wDEO6shVjc',
    'Wall Facing Handstand Hold': 'hUC_f45ZStI',
    'Barbell Seal Row': 'UzOhDqu-5Tw',
    'Offset Barbell Single Leg Deadlift': 'lIiRqIF8g84',
    'Barbell Skullcrusher': 'l3rHYPtMUo8',
    'Dumbbell Lateral Flexion': 'SzXd8aHZIMk',
    'Feet Elevated Stir The Pot': '99-MOqIJFQk',
    'Good Morning': 'YA-h3n9L4YU',
    'Single Leg Broad Jump': 'Of9XJPiGV0U',
    'Depth Jump': 'DxzbXy0lC6Y',
    'Clean & Jerk': 'PjY1rH4_MOA',
    'Barbell Front Rack Reverse Lunge': 'Vlgh0ImT5oU',
    'Weighted Chin Up': '6k6_0nEeMc0',
    'Seated Barbell Calf Raise': 'pEhcaxpvcOA',
    'Pull Up Lock Off Leg Raises': 'EbE_OusSDug',
    'Incline Dumbbell Bench Press': 'Fv5EYoJfRt4',
    'Cable Lat Pulldown Supinated Grip': 'bGCoh8-nv5c',
    'Weighted Push Up': 'G0hZD0DGeTA',
    'Bent Over Dumbbell Rear Delt Fly': 'hf7jnF45N_I',
    'Chest Supported Dumbbell Lateral Raises': 'tzDR3OI_n9U',
    'Back to Wall Barbell Biceps Curl': 'LiEYf5TrJHc',
    'Single Arm Barbell Farmer Carry': 'diFKABIda34',
  };

  const num = (n) => String(n).replace('.', ',');
  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const fechaDe = (i) => new Date(Date.UTC(2027, 0, 11 + i)).toISOString().slice(0, 10);
  const fechaLarga = (f) => DIAS[new Date(f + 'T00:00:00Z').getUTCDay()] + ' · ' + Number(f.slice(8)) + ' ene 2027';
  const LUGAR = { 0: 0, 2: 1, 4: 2 }; // lunes, miércoles y viernes

  const tope = (v) => (v == null ? '' : String(v).split('–').pop()); // en un rango, el máximo

  const armar = (sesion, hecha) => {
    let n = 0;
    return sesion.bloques.map(([titulo, ejercicios]) => ({
      titulo,
      ejercicios: ejercicios.map(([nombre, s, reps, extra]) => {
        const cargas = extra.kg == null ? [] : [].concat(extra.kg);
        return {
          ...extra, n: ++n, letra: String.fromCharCode(64 + n), nombre, s, reps, cargas,
          modo: [reps != null && 'reps', extra.seg && 'tiempo', cargas.length && 'carga', extra.rpe && 'rpe'].filter(Boolean).join('-'),
          comentario: '',
          series: Array.from({ length: s }, (_, i) => ({
            reps: tope(reps), tiempo: tope(extra.seg), carga: cargas.length ? num(cargas[i] ?? cargas[0]) : '',
            rpe: hecha ? tope(extra.rpe) : '', estado: hecha ? 'ok' : 'por',
          })),
        };
      }),
    }));
  };

  const inicial = {};
  for (let i = 0; i < 21; i++) {
    const s = SEMANA[LUGAR[i % 7]];
    const hecha = fechaDe(i) < HOY;
    if (s) inicial[fechaDe(i)] = { nombre: s.nombre, bloques: armar(s, hecha), completada: hecha };
  }

  // Con #E3 en la dirección, la prueba abre la sesión de hoy con todo hecho hasta la serie 3 del ejercicio E.
  // Así sigue donde quedó el teléfono de la página. #sola-E3 es la muestra que corre en ese teléfono.
  const sola = location.hash.startsWith('#sola') && parent !== window;
  const desde = /^#(?:sola-)?([A-Z])(\d+)$/.exec(location.hash);
  const letra = desde && desde[1];
  const MENSAJE = 'Me quedaban dos más. Te mandé el video.';
  if (desde) {
    const n = letra.charCodeAt(0) - 64, k = Number(desde[2]);
    for (const e of inicial[HOY].bloques.flatMap((b) => b.ejercicios)) {
      e.series.forEach((x, i) => { if (e.n < n || (e.n === n && i < k)) Object.assign(x, { estado: 'ok', rpe: tope(e.rpe) }); });
      if (e.n === n && e.devolucion && k === e.s) e.comentario = MENSAJE;
      if (sola) e.espera = true; // en la muestra, el coach contesta después del mensaje
    }
  }

  const lista = (sesion) => sesion.bloques.flatMap((b) => b.ejercicios);
  const contar = (ejs) => {
    const series = ejs.flatMap((e) => e.series);
    return { total: series.length, hechas: series.filter((x) => x.estado === 'ok').length };
  };

  function Video({ nombre }) {
    const [ver, setVer] = useState(false);
    const id = VIDEOS[nombre];
    return h('div', { className: 'video' }, ver
      ? h('iframe', { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`, title: 'Video: ' + nombre, allow: 'autoplay; encrypted-media; fullscreen', allowFullScreen: true, referrerPolicy: 'strict-origin-when-cross-origin' })
      : h('button', { type: 'button', onClick: () => setVer(true), 'aria-label': 'Ver video: ' + nombre },
        h('img', { src: `https://img.youtube.com/vi/${id}/hqdefault.jpg`, alt: '', loading: 'lazy' }), h('i', { 'aria-hidden': true }, '▶')));
  }

  const Nota = ({ titulo = 'Nota del coach', texto }) => h('div', { className: 'nota' }, h(U.MetaLabel, null, titulo), h('p', null, texto));

  function Ejercicio({ e, cambiar }) {
    const { hechas, total } = contar([e]);
    const completo = hechas === total;
    const serie = (i, parche) => cambiar({ series: e.series.map((x, j) => (j === i ? { ...x, ...parche } : x)) });
    const por = { texto: '×', tipo: 'separador' };
    const punto = { texto: '·', tipo: 'separador' };
    const kilos = e.cargas.map(num).join('/') + ' kg';
    const partes = [{ texto: String(e.s), tipo: 'numero' }];
    if (e.reps != null) partes.push(por, { texto: String(e.reps), tipo: 'numero' });
    if (e.seg) partes.push(por, { texto: e.seg + ' s', tipo: 'numero' });
    if (e.cargas.length) partes.push(punto, { texto: kilos, tipo: 'numero' });
    if (e.rpe) partes.push(punto, { texto: 'RPE ' + e.rpe, tipo: 'chico' });
    const frase = `${e.s} series de ` + (e.reps == null ? `${e.seg} segundos` : `${e.reps} repeticiones` + (e.seg ? ` de ${e.seg} segundos` : ''))
      + (e.cargas.length ? `, con ${kilos}` : '');
    return h(U.EjercicioCard, { n: e.n, letra: e.letra, nombre: e.nombre, completo },
      h(Video, { nombre: e.nombre }),
      e.nota && h(Nota, { texto: e.nota }),
      e.filmar && h(Nota, { titulo: 'Filmar', texto: 'Filmá este ejercicio y mandale el video a tu coach.' }),
      h(U.LineaDosis, { partes, frase }),
      h('div', { className: 'filas' },
        h(U.FilaSerie, { n: 0, cabecera: true, modo: e.modo }),
        e.series.map((x, i) => h(U.FilaSerie, {
          key: i, n: i + 1, modo: e.modo, reps: x.reps, tiempo: x.tiempo, carga: x.carga, rpe: x.rpe, estado: x.estado,
          onCambio: (campo, valor) => serie(i, { [campo]: valor }),
          onConfirmar: () => serie(i, { estado: x.estado === 'ok' ? 'por' : 'ok' }),
        }))),
      e.descanso && h('span', { className: 'chico' }, 'Descanso ' + e.descanso + ' s'),
      h(U.Textarea, { variant: 'flat', rows: 1, value: e.comentario, placeholder: 'Contame cómo te fue', 'aria-label': 'Comentario de ' + e.nombre, onChange: (ev) => cambiar({ comentario: ev.target.value }) }),
      completo && !e.espera && e.devolucion && h(U.ComentarioCoach, { texto: e.devolucion }),
      e.ultima && !completo && h(U.UltimaVez, { fecha: e.ultima.fecha, series: e.ultima.series.map(([reps, c, rpe]) => ({ reps, carga: num(c), rpe })) }));
  }

  function Sesion({ sesion, fecha, cambiar, volver, terminar }) {
    const { hechas, total } = contar(lista(sesion));
    const cambiarEj = (n) => (parche) => cambiar({ bloques: sesion.bloques.map((b) => ({ ...b, ejercicios: b.ejercicios.map((e) => (e.n === n ? { ...e, ...parche } : e)) })) });
    return h(React.Fragment, null,
      h(U.ResumenProgreso, { hechas, total, onVolver: volver }),
      h('main', { className: 'scroll' }, h('div', { className: 'pila' },
        h('div', null, h('h1', { style: { fontSize: 20, fontWeight: 700, lineHeight: 1.2 } }, sesion.nombre), h('span', { className: 'chico' }, fechaLarga(fecha))),
        sesion.bloques.map((b) => h(React.Fragment, { key: b.titulo },
          h(U.MetaLabel, null, b.titulo),
          b.ejercicios.map((e) => h(Ejercicio, { key: e.n, e, cambiar: cambiarEj(e.n) })))),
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
              lista(s).map((e) => h('p', { key: e.n }, h('b', null, e.letra), e.nombre))),
            h('div', { style: { padding: '2px 16px 14px' } }, h(U.Button, { variant: 'primary', size: 'lg', className: 'w-full', onClick: abrir },
              s.completada ? 'ver sesión' : contar(lista(s)).hechas ? 'seguir' : 'empezar'))))));
  }

  let cambiarMuestra; // la muestra cambia el ejercicio sin pasar por el teclado
  function App() {
    const [sesiones, setSesiones] = useState(inicial);
    const [dia, setDia] = useState(HOY);
    const [abierta, setAbierta] = useState(!!desde);
    const [aviso, setAviso] = useState('');
    const cerrarAviso = useRef(() => setAviso('')).current;
    const cambiar = (parche) => setSesiones((t) => ({ ...t, [dia]: { ...t[dia], ...parche } }));
    const terminar = () => {
      const completada = !sesiones[dia].completada;
      cambiar({ completada });
      if (completada) setAbierta(false);
      setAviso(completada ? 'Sesión completada' : 'Sesión reabierta');
    };
    cambiarMuestra = (parche) => setSesiones((t) => ({ ...t, [HOY]: { ...t[HOY], bloques: t[HOY].bloques.map((b) => ({ ...b, ejercicios: b.ejercicios.map((e) => (e.letra === letra ? { ...e, ...parche } : e)) })) } }));
    useEffect(() => {
      const filas = desde && document.querySelectorAll('.filas')[letra.charCodeAt(0) - 65];
      if (filas && letra !== 'A') document.querySelector('.scroll').scrollTop = filas.parentElement.offsetTop - document.querySelector('.scroll').offsetTop - 12;
    }, []);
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

  // Muestras que corren solas en los teléfonos de la página. Empiezan cuando la página avisa que se ven.
  if (sola) {
    const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
    const avisar = (que) => parent.postMessage(que, location.origin);
    const dedo = document.createElement('div');
    dedo.className = 'dedo';
    const ir = async (el) => {
      const r = el.getBoundingClientRect();
      dedo.style.transform = `translate(${r.left + r.width / 2}px,${r.top + r.height / 2}px)`;
      dedo.style.opacity = 1;
      await espera(950);
    };
    const tocar = async (el) => {
      await ir(el);
      dedo.classList.add('toca');
      await espera(180);
      el.click();
      await espera(220);
      dedo.classList.remove('toca');
    };
    const ficha = () => document.querySelectorAll('.filas')[letra ? letra.charCodeAt(0) - 65 : 0].parentElement;
    const serie = (n) => ficha().querySelector(`[aria-label="Confirmar serie ${n}"]`);
    // sube la ficha hasta que el borde de abajo de el quede a esa altura, por encima del cartel de la página
    const subir = async (el, y) => {
      const caja = document.querySelector('.scroll');
      caja.scrollBy({ top: Math.max(0, el.getBoundingClientRect().bottom - y), behavior: 'smooth' });
      await espera(800);
    };
    const muestras = {
      // abre la sesión y hace la primera serie
      hoy: async () => {
        await tocar([...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'empezar'));
        await espera(900);
        await tocar(serie(1));
        await espera(700);
        await ir(serie(2));
        dedo.classList.add('espera');
      },
      // carga la cuarta serie y deja la última esperando
      E: async () => {
        await subir(serie(5), 640);
        await tocar(serie(4));
        await espera(700);
        await ir(serie(5));
        dedo.classList.add('espera');
      },
      // termina el ejercicio, le escribe al coach y el coach contesta
      F: async () => {
        await subir(ficha().querySelector('textarea'), 560);
        await tocar(serie(4));
        await espera(400);
        await tocar(ficha().querySelector('textarea'));
        dedo.style.opacity = 0;
        for (let i = 3; i < MENSAJE.length + 3; i += 3) { cambiarMuestra({ comentario: MENSAJE.slice(0, i) }); await espera(75); }
        await espera(900);
        cambiarMuestra({ espera: false });
        await espera(100);
        await subir(ficha(), 660);
      },
    };
    const correr = async () => {
      document.body.append(dedo);
      await espera(400);
      await muestras[letra || 'hoy']();
      avisar('muestra-lista');
    };
    // sin { once: true }: la etiqueta de Netlify también manda mensajes acá y gastaba el único
    let arranco = false;
    addEventListener('message', (e) => {
      if (arranco || e.origin !== location.origin || e.data !== 'muestra-arrancar') return;
      arranco = true;
      correr();
    });
    document.documentElement.classList.add('sola');
    requestAnimationFrame(() => setTimeout(() => avisar('muestra-cargada'), 100));
  }
})();
