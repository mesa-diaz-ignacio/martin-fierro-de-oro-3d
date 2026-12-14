# Martin Fierro de Oro (3D)

Estatuilla del Martín Fierro de Oro en 3D, para la web: el gaucho dorado con su guitarra. Está hecha con [three.js](https://threejs.org) y geometría procedural: no hay modelos ni texturas para descargar. Las mallas, el martillado del poncho, las rayas del cilindro y el entorno que refleja el oro se generan en el navegador.

- Gaucho facetado como la pieza real, cilindro torneado y base de laca negra con una alfombrita roja de tela abajo.
- Escena lista para usar: renderer transparente, entorno de teatro a oscuras, cañón cenital y contraluz.
- O solo el modelo (`crearEstatuilla`), para meterlo en tu propia escena.
- Sin bucle propio: vos decidís cuándo se dibuja (scroll, arrastre, giro automático).

**En vivo:** <https://martin-fierro-de-oro-3d.vercel.app>

## Probarla

```bash
git clone https://github.com/mesa-diaz-ignacio/martin-fierro-de-oro-3d.git
cd martin-fierro-de-oro-3d
npm install
npm run dev
```

y abrí <http://localhost:4173>. Es la misma página que está publicada: arrastrando a los costados gira y arrastrando para arriba o abajo se inclina, así se ve la alfombrita.

## Instalación

```bash
npm install three github:mesa-diaz-ignacio/martin-fierro-de-oro-3d
```

`three` es una dependencia par (`>=0.160`): usa la versión que ya tenga tu proyecto.

## Uso

### Con la escena incluida

```ts
import { crearEscena } from "martin-fierro-de-oro-3d";

const lienzo = document.querySelector("canvas")!;
const escena = crearEscena(lienzo, { dprMax: 2 });

new ResizeObserver(() =>
  escena.medir(lienzo.clientWidth, lienzo.clientHeight),
).observe(lienzo);

let giro = 0;
function cuadro() {
  giro += 0.01;
  escena.dibujar({
    sube: 1, // 0 = abajo y a oscuras, 1 = arriba e iluminada
    giro, // radianes; 0 = de frente
    punteroX: 0, // balanceo con el puntero, de -1 a 1
    punteroY: 0,
    avance: 1, // de 0 a 1: hace correr los reflejos del entorno
    ascenso: 0, // cuánto baja cuando `sube` es 0 (fracción del alto)
    inclinacion: 0, // opcional: radianes hacia adelante o atrás, para verla desde abajo
  });
  requestAnimationFrame(cuadro);
}
cuadro();

// Al desmontar:
// escena.dispose();
```

La cámara encuadra la estatuilla entera de alto y deja lugar para que la base gire sin cortarse. El lienzo es transparente: el fondo lo pone tu CSS.

### Solo el modelo

```ts
import { crearEstatuilla, ALTO } from "martin-fierro-de-oro-3d";

const estatuilla = crearEstatuilla();
estatuilla.grupo.position.y = -ALTO / 2; // el piso de la estatuilla está en y = 0
miEscena.add(estatuilla.grupo);
```

El oro es metal puro (`metalness: 1`), así que sin un `scene.environment` se ve negro. Necesita un mapa de entorno (por ejemplo `RoomEnvironment` con `PMREMGenerator`) o la escena incluida.

### Con React

```tsx
import { useEffect, useRef } from "react";
import { crearEscena } from "martin-fierro-de-oro-3d";

export function Estatuilla() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const lienzo = ref.current!;
    const escena = crearEscena(lienzo);
    const medir = () => escena.medir(lienzo.clientWidth, lienzo.clientHeight);
    const ro = new ResizeObserver(medir);
    ro.observe(lienzo);
    let raf = 0;
    let giro = 0;
    const cuadro = () => {
      giro += 0.008;
      escena.dibujar({ sube: 1, giro, punteroX: 0, punteroY: 0, avance: 1, ascenso: 0 });
      raf = requestAnimationFrame(cuadro);
    };
    cuadro();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      escena.dispose();
    };
  }, []);
  return <canvas ref={ref} style={{ width: "100%", height: "100%" }} />;
}
```

Con Next.js, cargá el componente solo en el cliente (`"use client"` y, si querés, `dynamic(..., { ssr: false })`): usa `document` para generar las texturas.

### Con placa propia

La estatuilla viene sin placa. Para grabarle una, pasá los renglones y, si querés, tu logo:

```ts
const logo = new Image();
logo.src = "/mi-logo.svg";
await logo.decode();
await document.fonts.ready; // que la fuente esté cargada antes de grabar

const escena = crearEscena(lienzo, {
  placa: {
    logo, // opcional: se graba con la tinta de la placa (o a color con `logoEnColor: true`)
    renglones: ["PREMIO A LA", "MEJOR COREOGRAFÍA", { texto: "EDICIÓN 2026", tamano: 0.8 }],
    fuente: '"Oswald", sans-serif', // opcional; por defecto, una condensada del sistema
  },
});

// Cambiarla o sacarla en cualquier momento:
escena.ponerPlaca({ renglones: ["OTRO TEXTO"] });
escena.ponerPlaca(false);
```

Los renglones van centrados y, si alguno no entra en el ancho de la placa (que se angosta hacia arriba), se comprime solo en horizontal, como un grabado. La landing usa el botón «Poner placa» con el texto original: MARTÍN FIERRO / de ORO / de DANZA / EDICIÓN 2026.

## API

| Exporta | Qué es |
| --- | --- |
| `crearEscena(canvas, { dprMax?, fieltro?, placa? })` | Renderer, entorno, luces y cámara. Devuelve `{ medir, dibujar, ponerPlaca, triangulos, dispose }`. |
| `crearEstatuilla({ fieltro?, placa? })` | El modelo solo: `{ grupo, laca, materiales, rayas, ponerPlaca, triangulos, dispose }`. |
| `placa` | `{ renglones, logo?, logoEnColor?, fuente?, peso?, metal?, tinta? }` o `false` (por defecto, sin placa). |
| `fieltro` | Color de la alfombrita de abajo (cualquier color de three, por defecto `0xb3101c`) o `false` para dejar la base lisa. |
| `ALTO` | Alto de la estatuilla en unidades de three (11,38). |
| `RADIO` | Radio que barre la base al girar. |

## Aviso

Es un modelo hecho a mano e inspirado en la estatuilla del premio Martín Fierro. No trae el logo de APTRA ni ninguna otra marca (la placa se graba con lo que pase quien la use), y no tiene relación con APTRA ni con los premios.

## Licencia

[MIT](LICENSE)
