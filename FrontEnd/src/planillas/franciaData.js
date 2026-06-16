import backgroundFc from "./assets/francia/background-fc.png";

import adrienRabiot from "./assets/francia/jugadores/adrien-rabiot.png";
import aurelienTchouameni from "./assets/francia/jugadores/aurelien-tchouameni.png";
import bradleyBarcola from "./assets/francia/jugadores/bradley-barcola.png";
import dayotUpamecano from "./assets/francia/jugadores/dayot-upamecano.png";
import desireDoue from "./assets/francia/jugadores/desire-doue.png";
import eduardoCamavinga from "./assets/francia/jugadores/eduardo-camavinga.png";
import hugoEkitike from "./assets/francia/jugadores/hugo-ekitike.png";
import ibrahimaKonate from "./assets/francia/jugadores/ibrahima-konate.png";
import julesKounde from "./assets/francia/jugadores/jules-kounde.png";
import kingsleyComan from "./assets/francia/jugadores/kingsley-coman.png";
import kylianMbappe from "./assets/francia/jugadores/kylian-mbappe.png";
import lucasDigne from "./assets/francia/jugadores/lucas-digne.png";
import manuKone from "./assets/francia/jugadores/manu-kone.png";
import michaelOlise from "./assets/francia/jugadores/michael-olise.png";
import mikeMaignan from "./assets/francia/jugadores/mike-maignan.png";
import ousmaneDembele from "./assets/francia/jugadores/ousmane-dembele.png";
import theoHernandez from "./assets/francia/jugadores/theo-hernandez.png";
import williamSaliba from "./assets/francia/jugadores/william-saliba.png";

export const franciaData = {
  id: "francia",
  nombre: "Francia",
  formacion: "4-3-3",
  background: backgroundFc,

  titulares: {
    ARQ: {
      id: 1,
      nombre: "Mike Maignan",
      posicion: "Arquero",
      imagen: mikeMaignan,
    },
    LD: {
      id: 2,
      nombre: "Jules Koundé",
      posicion: "Defensa",
      imagen: julesKounde,
    },
    DFC1: {
      id: 3,
      nombre: "Ibrahima Konaté",
      posicion: "Defensa",
      imagen: ibrahimaKonate,
    },
    DFC2: {
      id: 4,
      nombre: "William Saliba",
      posicion: "Defensa",
      imagen: williamSaliba,
    },
    LI: {
      id: 5,
      nombre: "Theo Hernández",
      posicion: "Defensa",
      imagen: theoHernandez,
    },
    MC1: {
      id: 6,
      nombre: "Adrien Rabiot",
      posicion: "Mediocampista",
      imagen: adrienRabiot,
    },
    MC2: {
      id: 7,
      nombre: "Aurélien Tchouaméni",
      posicion: "Mediocampista",
      imagen: aurelienTchouameni,
    },
    MC3: {
      id: 8,
      nombre: "Eduardo Camavinga",
      posicion: "Mediocampista",
      imagen: eduardoCamavinga,
    },
    EI: {
      id: 9,
      nombre: "Kylian Mbappé",
      posicion: "Delantero",
      imagen: kylianMbappe,
    },
    DC: {
      id: 10,
      nombre: "Ousmane Dembélé",
      posicion: "Delantero",
      imagen: ousmaneDembele,
    },
    ED: {
      id: 11,
      nombre: "Michael Olise",
      posicion: "Delantero",
      imagen: michaelOlise,
    },
  },

  suplentes: [
    {
      id: 12,
      nombre: "Dayot Upamecano",
      posicion: "Defensa",
      imagen: dayotUpamecano,
    },
    {
      id: 13,
      nombre: "Lucas Digne",
      posicion: "Defensa",
      imagen: lucasDigne,
    },
    {
      id: 14,
      nombre: "Manu Koné",
      posicion: "Mediocampista",
      imagen: manuKone,
    },
    {
      id: 15,
      nombre: "Bradley Barcola",
      posicion: "Delantero",
      imagen: bradleyBarcola,
    },
    {
      id: 16,
      nombre: "Désiré Doué",
      posicion: "Mediocampista / Delantero",
      imagen: desireDoue,
    },
    {
      id: 17,
      nombre: "Hugo Ekitike",
      posicion: "Delantero",
      imagen: hugoEkitike,
    },
    {
      id: 18,
      nombre: "Kingsley Coman",
      posicion: "Delantero",
      imagen: kingsleyComan,
    },
  ],
};

export const plantillaInicial = franciaData;