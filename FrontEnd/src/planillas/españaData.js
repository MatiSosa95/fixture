import backgroundFc from "./assets/españa/background-fc.png";

import alvaroMorata from "./assets/españa/jugadores/alvaro-morata.png";
import aymericLaporte from "./assets/españa/jugadores/aymeric-laporte.png";
import daniCarvajal from "./assets/españa/jugadores/dani-carvajal.png";
import daniOlmo from "./assets/españa/jugadores/dani-olmo.png";
import deanHuijsen from "./assets/españa/jugadores/dean-huijsen.png";
import fabianRuiz from "./assets/españa/jugadores/fabian-ruiz.png";
import ferranTorres from "./assets/españa/jugadores/ferran-torres.png";
import lamineYamal from "./assets/españa/jugadores/lamine-yamal.png";
import marcCucurella from "./assets/españa/jugadores/marc-cucurella.png";
import martinZubimendi from "./assets/españa/jugadores/martin-zubimendi.png";
import mikelMerino from "./assets/españa/jugadores/mikel-merino.png";
import mikelOyarzabal from "./assets/españa/jugadores/mikel-oyarzabal.png";
import nicoWilliams from "./assets/españa/jugadores/nico-williams.png";
import pedri from "./assets/españa/jugadores/pedri.png";
import pedroPorro from "./assets/españa/jugadores/pedro-porro.png";
import robinLeNormand from "./assets/españa/jugadores/robin-le-normand.png";
import rodri from "./assets/españa/jugadores/rodri.png";
import unaiSimon from "./assets/españa/jugadores/unai-simon.png";

export const espanaData = {
  id: "espana",
  nombre: "España",
  formacion: "4-3-3",
  background: backgroundFc,

  titulares: {
    ARQ: {
      id: 1,
      nombre: "Unai Simón",
      posicion: "Arquero",
      imagen: unaiSimon,
    },
    LD: {
      id: 2,
      nombre: "Dani Carvajal",
      posicion: "Defensa",
      imagen: daniCarvajal,
    },
    DFC1: {
      id: 3,
      nombre: "Robin Le Normand",
      posicion: "Defensa",
      imagen: robinLeNormand,
    },
    DFC2: {
      id: 4,
      nombre: "Aymeric Laporte",
      posicion: "Defensa",
      imagen: aymericLaporte,
    },
    LI: {
      id: 5,
      nombre: "Marc Cucurella",
      posicion: "Defensa",
      imagen: marcCucurella,
    },
    MC1: {
      id: 6,
      nombre: "Pedri",
      posicion: "Mediocampista",
      imagen: pedri,
    },
    MC2: {
      id: 7,
      nombre: "Rodri",
      posicion: "Mediocampista",
      imagen: rodri,
    },
    MC3: {
      id: 8,
      nombre: "Fabián Ruiz",
      posicion: "Mediocampista",
      imagen: fabianRuiz,
    },
    EI: {
      id: 9,
      nombre: "Nico Williams",
      posicion: "Delantero",
      imagen: nicoWilliams,
    },
    DC: {
      id: 10,
      nombre: "Álvaro Morata",
      posicion: "Delantero",
      imagen: alvaroMorata,
    },
    ED: {
      id: 11,
      nombre: "Lamine Yamal",
      posicion: "Delantero",
      imagen: lamineYamal,
    },
  },

  suplentes: [
    {
      id: 12,
      nombre: "Pedro Porro",
      posicion: "Defensa",
      imagen: pedroPorro,
    },
    {
      id: 13,
      nombre: "Dean Huijsen",
      posicion: "Defensa",
      imagen: deanHuijsen,
    },
    {
      id: 14,
      nombre: "Martín Zubimendi",
      posicion: "Mediocampista",
      imagen: martinZubimendi,
    },
    {
      id: 15,
      nombre: "Mikel Merino",
      posicion: "Mediocampista",
      imagen: mikelMerino,
    },
    {
      id: 16,
      nombre: "Dani Olmo",
      posicion: "Mediocampista / Delantero",
      imagen: daniOlmo,
    },
    {
      id: 17,
      nombre: "Ferran Torres",
      posicion: "Delantero",
      imagen: ferranTorres,
    },
    {
      id: 18,
      nombre: "Mikel Oyarzabal",
      posicion: "Delantero",
      imagen: mikelOyarzabal,
    },
  ],
};

export const plantillaInicial = espanaData;