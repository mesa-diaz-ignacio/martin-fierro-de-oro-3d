import { type Estatuilla, type OpcionesEstatuilla } from "./modelo.js";
/**
 * Escena de la estatuilla: renderer transparente, entorno generado (un teatro a oscuras con
 * paneles cálidos, sin nada descargado), cañón cenital y contraluz. No anima sola: quien la usa
 * llama a `dibujar` con el estado de cada cuadro.
 */
export type Estado = {
    /** 0 = abajo y a oscuras, 1 = arriba e iluminada. */
    sube: number;
    /** Giro sobre su eje, en radianes. 0 = de frente. */
    giro: number;
    /** Inclinación hacia adelante o atrás, en radianes (para mirarla desde abajo). Por defecto 0. */
    inclinacion?: number;
    /** Balanceo con el puntero, de -1 a 1 en cada eje. */
    punteroX: number;
    punteroY: number;
    /** Avance general (0 a 1): hace correr los reflejos del entorno. */
    avance: number;
    /** Cuánto baja a oscuras cuando `sube` es 0, en fracción de su alto. 0 = no se mueve. */
    ascenso: number;
};
export type EscenaEstatuilla = {
    medir: (ancho: number, alto: number) => void;
    dibujar: (e: Estado) => void;
    /** Pone, cambia o saca (`false`) la placa. Se ve en el próximo `dibujar`. */
    ponerPlaca: Estatuilla["ponerPlaca"];
    triangulos: number;
    dispose: () => void;
};
export declare function crearEscena(canvas: HTMLCanvasElement, op?: OpcionesEstatuilla & {
    /** Tope de densidad de píxeles. Por defecto 2; en teléfonos alcanza con 1,5. */
    dprMax?: number;
}): EscenaEstatuilla;
