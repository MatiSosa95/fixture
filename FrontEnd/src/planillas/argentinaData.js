import backgroundFc from "./assets/argentina/background-fc.png";

import dibu from "./assets/argentina/jugadores/dibu.png";
import rulli from "./assets/argentina/jugadores/rulli.png";
import musso from "./assets/argentina/jugadores/musso.png";

import molina from "./assets/argentina/jugadores/molina.png";
import montiel from "./assets/argentina/jugadores/montiel.png";
import romero from "./assets/argentina/jugadores/romero.png";
import otamendi from "./assets/argentina/jugadores/otamendi.png";
import tagliafico from "./assets/argentina/jugadores/tagliafico.png";
import senesi from "./assets/argentina/jugadores/senesi.png";
import lisandroMartinez from "./assets/argentina/jugadores/lisandro-martinez.png";
import facundoMedina from "./assets/argentina/jugadores/facundo-medina.png";

import paredes from "./assets/argentina/jugadores/paredes.png";
import dePaul from "./assets/argentina/jugadores/de-paul.png";
import enzo from "./assets/argentina/jugadores/enzo.png";
import macAllister from "./assets/argentina/jugadores/mac-allister.png";
import exequielPalacios from "./assets/argentina/jugadores/exequiel-palacios.png";
import giovaniLoCelso from "./assets/argentina/jugadores/giovani-lo-celso.png";

import messi from "./assets/argentina/jugadores/messi.png";
import julianAlvarez from "./assets/argentina/jugadores/julian-alvarez.png";
import lautaroMartinez from "./assets/argentina/jugadores/lautaro-martinez.png";
import nicoGonzalez from "./assets/argentina/jugadores/nico-gonzalez.png";
import nicoPaz from "./assets/argentina/jugadores/nico-paz.png";
import almada from "./assets/argentina/jugadores/almada.png";
import giulianoSimeone from "./assets/argentina/jugadores/giuliano-simeone.png";
import joseLopez from "./assets/argentina/jugadores/jose-lopez.png";
import barco from "./assets/argentina/jugadores/barco.png";

export const argentinaData = {
  id: "argentina",
  nombre: "Argentina",
  formacion: "4-3-3",
  background: backgroundFc,

  titulares: {
    ARQ: {
      id: 1,
      nombre: "Emiliano Martínez",
      posicion: "Arquero",
      imagen: dibu,
    },
    LD: {
      id: 2,
      nombre: "Nahuel Molina",
      posicion: "Defensa / Volante",
      imagen: molina,
    },
    DFC1: {
      id: 3,
      nombre: "Cristian Romero",
      posicion: "Defensa",
      imagen: romero,
    },
    DFC2: {
      id: 4,
      nombre: "Nicolás Otamendi",
      posicion: "Defensa",
      imagen: otamendi,
    },
    LI: {
      id: 5,
      nombre: "Nicolás Tagliafico",
      posicion: "Defensa",
      imagen: tagliafico,
    },
    MC1: {
      id: 6,
      nombre: "Alexis Mac Allister",
      posicion: "Mediocampista",
      imagen: macAllister,
    },
    MC2: {
      id: 7,
      nombre: "Enzo Fernández",
      posicion: "Mediocampista",
      imagen: enzo,
    },
    MC3: {
      id: 8,
      nombre: "Rodrigo De Paul",
      posicion: "Mediocampista",
      imagen: dePaul,
    },
    EI: {
      id: 9,
      nombre: "Nicolás González",
      posicion: "Delantero",
      imagen: nicoGonzalez,
    },
    DC: {
      id: 10,
      nombre: "Julián Álvarez",
      posicion: "Delantero",
      imagen: julianAlvarez,
    },
    ED: {
      id: 11,
      nombre: "Lionel Messi",
      posicion: "Delantero / Mediocampista",
      imagen: messi,
    },
  },

  suplentes: [
    {
      id: 12,
      nombre: "Gerónimo Rulli",
      posicion: "Arquero",
      imagen: rulli,
    },
    {
      id: 13,
      nombre: "Juan Musso",
      posicion: "Arquero",
      imagen: musso,
    },
    {
      id: 14,
      nombre: "Gonzalo Montiel",
      posicion: "Defensa / Volante",
      imagen: montiel,
    },
    {
      id: 15,
      nombre: "Marcos Senesi",
      posicion: "Defensa",
      imagen: senesi,
    },
    {
      id: 16,
      nombre: "Lisandro Martínez",
      posicion: "Defensa",
      imagen: lisandroMartinez,
    },
    {
      id: 17,
      nombre: "Facundo Medina",
      posicion: "Defensa",
      imagen: facundoMedina,
    },
    {
      id: 18,
      nombre: "Leandro Paredes",
      posicion: "Mediocampista",
      imagen: paredes,
    },
    {
      id: 19,
      nombre: "Exequiel Palacios",
      posicion: "Mediocampista",
      imagen: exequielPalacios,
    },
    {
      id: 20,
      nombre: "Giovani Lo Celso",
      posicion: "Mediocampista",
      imagen: giovaniLoCelso,
    },
    {
      id: 21,
      nombre: "Valentín Barco",
      posicion: "Defensa / Volante",
      imagen: barco,
    },
    {
      id: 22,
      nombre: "Nico Paz",
      posicion: "Mediocampista / Delantero",
      imagen: nicoPaz,
    },
    {
      id: 23,
      nombre: "Thiago Almada",
      posicion: "Mediocampista / Delantero",
      imagen: almada,
    },
    {
      id: 24,
      nombre: "Giuliano Simeone",
      posicion: "Delantero",
      imagen: giulianoSimeone,
    },
    {
      id: 25,
      nombre: "Lautaro Martínez",
      posicion: "Delantero",
      imagen: lautaroMartinez,
    },
    {
      id: 26,
      nombre: "José Manuel López",
      posicion: "Delantero",
      imagen: joseLopez,
    },
  ],
};

export const plantillaInicial = argentinaData;