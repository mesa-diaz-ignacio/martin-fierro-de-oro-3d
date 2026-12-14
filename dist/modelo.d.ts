import { type ColorRepresentation, Group, MeshPhysicalMaterial } from "three";
/**
 * Estatuilla dorada del gaucho con guitarra, modelada a mano con geometría procedural: no carga
 * ningún archivo, todo (mallas y texturas) se genera en el navegador.
 *
 * Las medidas salen de una foto de la pieza real, fila por fila, deshaciendo la perspectiva de la
 * cámara (a 31 unidades del eje y a 5,5 del piso): 1 unidad = 100 px sobre el plano del eje. Por
 * eso los comentarios hablan de «la foto».
 *
 * De abajo hacia arriba: base negra (0 a 4,31), cilindro dorado (4,31 a 6,2) y el gaucho
 * (6,2 a 11,38), facetado como la pieza real. El frente mira a +Z.
 */
export declare const ALTO = 11.38;
/** Media diagonal del zócalo: el radio que barre la base al girar. */
export declare const RADIO: number;
/** Un renglón de la placa: el texto solo, o con un tamaño relativo (1 = normal). */
export type Renglon = string | {
    texto: string;
    tamano?: number;
};
export type OpcionesPlaca = {
    /** Los renglones grabados, de arriba hacia abajo. */
    renglones: Renglon[];
    /**
     * Un logo arriba de los renglones: una imagen ya cargada (img, canvas, ImageBitmap, SVG
     * convertido a imagen). Se graba con la tinta de la placa, salvo que `logoEnColor` sea true.
     */
    logo?: CanvasImageSource;
    logoEnColor?: boolean;
    /** Familia tipográfica, en sintaxis de CSS. Por defecto, una condensada del sistema. */
    fuente?: string;
    /** Peso de la letra. Por defecto 700. */
    peso?: number | string;
    /** Color del metal y de la tinta. */
    metal?: string;
    tinta?: string;
};
export type Estatuilla = {
    grupo: Group;
    /** La laca de la base: la escena le pone un entorno más difuso que el del oro. */
    laca: MeshPhysicalMaterial;
    /** Los materiales, por si se quieren ajustar en vivo. */
    materiales: Record<string, MeshPhysicalMaterial>;
    /** Peso y exponente del rayado del cilindro. */
    rayas: {
        uRelieve: {
            value: number;
        };
        uGama: {
            value: number;
        };
    };
    triangulos: number;
    /**
     * Pone la placa grabada en el frente de la base (o la cambia por otra), o la saca con `false`.
     * Las fuentes y el logo tienen que estar cargados antes: el grabado se dibuja en el momento.
     */
    ponerPlaca: (placa: OpcionesPlaca | false) => void;
    dispose: () => void;
};
export type OpcionesEstatuilla = {
    /** Placa grabada en el frente de la base. Por defecto no lleva. */
    placa?: OpcionesPlaca | false;
    /**
     * Color de la alfombrita pegada debajo de la base, o `false` para dejarla en laca lisa. Por
     * defecto, rojo de alfombra roja.
     */
    fieltro?: ColorRepresentation | false;
};
export declare function crearEstatuilla({ fieltro: colorFieltro, placa, }?: OpcionesEstatuilla): Estatuilla;
