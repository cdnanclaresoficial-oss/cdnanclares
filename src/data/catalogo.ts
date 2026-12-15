import type { Producto } from "@/types";

export const TALLAS_ROPA = ["8XS", "7XS", "6XS", "5XS", "4XS", "3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL"];
export const TALLAS_MEDIAS = ["S hasta 39", "M 39 a 42", "L +42"];

const ropa = (
  partial: Omit<Producto, "tallas" | "precio"> & { tallas?: string[] },
): Producto => ({
  ...partial,
  tallas: partial.tallas ?? TALLAS_ROPA,
  precio: partial.precioNoSocio,
});

export const CATALOGO: Producto[] = [
  ropa({
    id: "pack-club",
    nombre: "Pack Club",
    descripcion: "Equipación completa de la temporada. IVA incluido. Mismo precio para socios y no socios.",
    precioSocio: 230,
    precioNoSocio: 230,
    imagen: "/tienda/pack-club.jpg",
    categoria: "Pack",
    seleccionarMedias: true,
    incluye: [
      "Anorak",
      "2 camisetas azules",
      "1 camiseta blanca",
      "Sudadera con media cremallera",
      "Chaqueta de chándal",
      "Pantalón de chándal",
      "2 culotes",
      "2 pares de medias",
      "1 peto reversible",
      "Mochila",
    ],
  }),
  ropa({
    id: "camiseta-blanca-paseo",
    nombre: "Camiseta blanca de paseo",
    descripcion: "Camiseta oficial de paseo, con el escudo y el año 1960 en la espalda.",
    precioSocio: 20,
    precioNoSocio: 25,
    imagen: "/tienda/camiseta-blanca-paseo.jpg",
    categoria: "Paseo",
  }),
  ropa({
    id: "polo-paseo",
    nombre: "Polo de paseo",
    descripcion: "Polo oficial azul marino con vivo rojo y escudo del club.",
    precioSocio: 30,
    precioNoSocio: 35,
    imagen: "/tienda/polo-paseo.jpg",
    categoria: "Paseo",
  }),
  ropa({
    id: "bermuda-paseo",
    nombre: "Bermuda de paseo",
    descripcion: "Bermuda oficial de paseo con escudo del C.D. Nanclares.",
    precioSocio: 25,
    precioNoSocio: 30,
    imagen: "/tienda/bermuda-paseo.jpg",
    categoria: "Paseo",
  }),
  ropa({
    id: "pantalon-largo-paseo",
    nombre: "Pantalón largo de paseo",
    descripcion: "Pantalón largo oficial de paseo, con el nombre del club en la pierna.",
    precioSocio: 25,
    precioNoSocio: 30,
    imagen: "/tienda/pantalon-largo-paseo.jpg",
    categoria: "Paseo",
  }),
  ropa({
    id: "chaqueta-chandal-paseo",
    nombre: "Chaqueta chándal de paseo",
    descripcion: "Chaqueta de chándal oficial. Espalda con C.D. Nanclares 1960.",
    precioSocio: 35,
    precioNoSocio: 40,
    imagen: "/tienda/chaqueta-chandal.jpg",
    categoria: "Paseo",
  }),
  ropa({
    id: "chaleco-paseo",
    nombre: "Chaleco de paseo",
    descripcion: "Chaleco acolchado oficial, sin mangas, con escudo del club.",
    precioSocio: 40,
    precioNoSocio: 45,
    imagen: "/tienda/chaleco-paseo.jpg",
    categoria: "Paseo",
  }),
  ropa({
    id: "chubasquero",
    nombre: "Chubasquero",
    descripcion: "Chubasquero oficial cortavientos con el escudo de Nanclares.",
    precioSocio: 20,
    precioNoSocio: 25,
    imagen: "/tienda/chubasquero.jpg",
    categoria: "Paseo",
  }),
  ropa({
    id: "anorak",
    nombre: "Chaquetón anorak",
    descripcion: "Anorak oficial con capucha, hombros en rojo y escudo del club.",
    precioSocio: 50,
    precioNoSocio: 60,
    imagen: "/tienda/anorak.jpg",
    categoria: "Paseo",
  }),
  ropa({
    id: "sudadera-celeste",
    nombre: "Sudadera celeste de entrenamiento",
    descripcion: "Sudadera de entrenamiento con media cremallera. Espalda con C.D. Nanclares 1960.",
    precioSocio: 30,
    precioNoSocio: 35,
    imagen: "/tienda/sudadera-celeste.jpg",
    categoria: "Entrenamiento",
  }),
  ropa({
    id: "camiseta-entrenamiento",
    nombre: "Camiseta de entrenamiento",
    descripcion: "Camiseta oficial de entrenamiento, azul, con vivo rojo y el año 1960 en la espalda.",
    precioSocio: 20,
    precioNoSocio: 25,
    imagen: "/tienda/camiseta-entrenamiento.jpg",
    categoria: "Entrenamiento",
  }),
  ropa({
    id: "camiseta-termica",
    nombre: "Camiseta térmica",
    descripcion: "Camiseta térmica de manga larga con las iniciales del club en el brazo.",
    precioSocio: 20,
    precioNoSocio: 25,
    imagen: "/tienda/camiseta-termica.jpg",
    categoria: "Entrenamiento",
  }),
  ropa({
    id: "peto",
    nombre: "Peto",
    descripcion: "Peto reversible de entrenamiento con el escudo de Nanclares. Talla única.",
    precioSocio: 12,
    precioNoSocio: 15,
    imagen: "/tienda/peto.jpg",
    categoria: "Entrenamiento",
    tallas: ["Única"],
  }),
  ropa({
    id: "culote-juego",
    nombre: "Culote de juego",
    descripcion: "Culote oficial de partido, azul marino con detalle rojo.",
    precioSocio: 15,
    precioNoSocio: 18,
    imagen: "/tienda/culote-juego.jpg",
    categoria: "Juego",
  }),
  ropa({
    id: "medias-juego",
    nombre: "Medias de juego",
    descripcion: "Medias oficiales de partido, azul marino y blanco.",
    precioSocio: 8,
    precioNoSocio: 12,
    imagen: "/tienda/medias-juego.jpg",
    categoria: "Juego",
    tallas: TALLAS_MEDIAS,
  }),
  ropa({
    id: "mochila",
    nombre: "Mochila",
    descripcion: "Mochila oficial Joma con el escudo y el nombre del club. Talla única.",
    precioSocio: 30,
    precioNoSocio: 40,
    imagen: "/tienda/mochila.jpg",
    categoria: "Accesorios",
    tallas: ["Única"],
  }),
  ropa({
    id: "mochila-pequena",
    nombre: "Bolsa",
    descripcion: "Bolsa oficial del club, con el escudo de Nanclares. Talla única.",
    precioSocio: 10,
    precioNoSocio: 15,
    imagen: "/tienda/mochila-pequena.jpg",
    categoria: "Accesorios",
    tallas: ["Única"],
  }),
  ropa({
    id: "zapatillero",
    nombre: "1. Zapatillero",
    descripcion: "Zapatillero oficial Joma con el nombre Nanclares. Talla única.",
    precioSocio: 12,
    precioNoSocio: 15,
    imagen: "/tienda/zapatillero.jpg",
    categoria: "Accesorios",
    tallas: ["Única"],
  }),
  ropa({
    id: "zapatillero-2",
    nombre: "2. Zapatillero",
    descripcion: "Zapatillero oficial Musai con el nombre Nanclares y el escudo del club. Talla única. Precio único.",
    precioSocio: 15,
    precioNoSocio: 15,
    imagen: "/tienda/zapatillero-musai.jpg",
    categoria: "Accesorios",
    tallas: ["Única"],
  }),
  ropa({
    id: "bufanda",
    nombre: "Bufanda CDN",
    descripcion: "Bufanda oficial del club, azul y granate, con C.D. Nanclares 1960 y el escudo. Talla única. Precio único.",
    precioSocio: 15,
    precioNoSocio: 15,
    imagen: "/tienda/bufanda.jpg",
    categoria: "Accesorios",
    tallas: ["Única"],
  }),
];

export const CATEGORIAS_TIENDA = ["Todas", "Pack", "Paseo", "Entrenamiento", "Juego", "Accesorios"] as const;

export const instruccionesTienda = [
  "Eres el asistente de la tienda oficial del C.D. Nanclares. Responde solo con esta equipación. Si preguntan por un artículo que no está en el catálogo, di que no está a la venta.",
  "Hay dos tarifas: socio y no socio. En la tienda se elige una y el carrito usa ese precio.",
  `Tallas de ropa: ${TALLAS_ROPA.join(", ")}.`,
  `Tallas de medias: ${TALLAS_MEDIAS.join(", ")}.`,
  "Mochila, bolsa, peto, zapatillero y bufanda son talla única.",
  "El Pack Club cuesta 230 € con IVA incluido, el mismo precio para socios y no socios. Hay que elegir talla de equipación y talla de medias. Incluye anorak, 2 camisetas azules, 1 camiseta blanca, sudadera con media cremallera, chaqueta de chándal, pantalón de chándal, 2 culotes, 2 pares de medias, 1 peto reversible y mochila.",
  "No se paga con tarjeta en la web. El pedido se confirma en la tienda, el club lo recibe por email y quien compra recibe confirmación. El pago se hace al recoger la equipación en el club.",
].join(" ");

export const resumenCatalogo = CATALOGO.map((p) => ({
  nombre: p.nombre,
  categoria: p.categoria,
  precioSocio: p.precioSocio,
  precioNoSocio: p.precioNoSocio,
  tallas: p.tallas,
  tallasMedias: p.seleccionarMedias ? TALLAS_MEDIAS : null,
  descripcion: p.descripcion,
  incluye: p.incluye ?? null,
}));

export function precioTarifa(producto: Producto, esSocio: boolean) {
  return esSocio ? producto.precioSocio : producto.precioNoSocio;
}

function euros(valor: number) {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(valor);
}

function normalizar(texto: string) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function fichaProducto(producto: Producto) {
  const precio =
    producto.precioSocio === producto.precioNoSocio
      ? `${euros(producto.precioSocio)} para socios y no socios`
      : `socio ${euros(producto.precioSocio)}, no socio ${euros(producto.precioNoSocio)}`;
  const tallas = producto.seleccionarMedias
    ? `Talla de equipación: ${producto.tallas.join(", ")}. Talla de medias: ${TALLAS_MEDIAS.join(", ")}.`
    : `Tallas: ${producto.tallas.join(", ")}.`;
  const incluye = producto.incluye?.length ? ` Incluye: ${producto.incluye.join(", ")}.` : "";
  return `${producto.nombre}: ${precio}. ${tallas}${incluye}`;
}

export function responderTiendaLocal(pregunta: string) {
  const consulta = normalizar(pregunta);

  if (/media|calcetin/.test(consulta)) {
    const medias = CATALOGO.find((p) => p.id === "medias-juego")!;
    return fichaProducto(medias);
  }

  if (/pack/.test(consulta)) {
    return fichaProducto(CATALOGO.find((p) => p.id === "pack-club")!);
  }

  if (/talla/.test(consulta)) {
    return `La ropa va en estas tallas: ${TALLAS_ROPA.join(", ")}. Las medias: ${TALLAS_MEDIAS.join(", ")}. Mochila, bolsa, peto, zapatillero y bufanda son talla única.`;
  }

  if (/pago|pagar|tarjeta|recoger|pedido|email|correo/.test(consulta)) {
    return "El pedido se confirma en la tienda, con talla y tarifa de socio o no socio. No se cobra con tarjeta. El club lo recibe por email y quien compra recibe la confirmación. El pago se hace al recoger la equipación en el club.";
  }

  const coincidencias = CATALOGO.filter((producto) => {
    const nombre = normalizar(producto.nombre);
    const palabras = nombre.split(" ").filter((palabra) => palabra.length > 3);
    return consulta.includes(nombre) || palabras.some((palabra) => consulta.includes(palabra));
  });

  if (coincidencias.length > 0) {
    return coincidencias.map(fichaProducto).join("\n\n");
  }

  const lista = CATALOGO.map((producto) => producto.nombre).join(", ");
  return `Puedo decirte el precio y la talla de la equipación oficial: ${lista}.`;
}
