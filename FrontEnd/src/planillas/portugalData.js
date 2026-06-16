import backgroundFc from "./assets/portugal/background-fc.png";

import bernardoSilva from "./assets/portugal/jugadores/bernardo-silva.png";
import brunoFernandes from "./assets/portugal/jugadores/bruno-fernandes.png";
import cristianoRonaldo from "./assets/portugal/jugadores/cristiano-ronaldo.png";
import diogoCosta from "./assets/portugal/jugadores/diogo-costa.png";
import diogoDalot from "./assets/portugal/jugadores/diogo-dalot.png";
import franciscoTrincao from "./assets/portugal/jugadores/francisco-trincao.png";
import goncaloInacio from "./assets/portugal/jugadores/goncalo-inacio.png";
import goncaloRamos from "./assets/portugal/jugadores/goncalo-ramos.png";
import joaoCancelo from "./assets/portugal/jugadores/joao-cancelo.png";
import joaoFelix from "./assets/portugal/jugadores/joao-felix.png";
import joaoNeves from "./assets/portugal/jugadores/joao-neves.png";
import joseSa from "./assets/portugal/jugadores/jose-sa.png";
import nunoMendes from "./assets/portugal/jugadores/nuno-mendes.png";
import pedroNeto from "./assets/portugal/jugadores/pedro-neto.png";
import rafaelLeao from "./assets/portugal/jugadores/rafael-leao.png";
import rubenDias from "./assets/portugal/jugadores/ruben-dias.png";
import rubenNeves from "./assets/portugal/jugadores/ruben-neves.png";
import vitinha from "./assets/portugal/jugadores/vitinha.png";

export const portugalData = {
  id: "portugal",
  nombre: "Portugal",
  formacion: "4-3-3",
  background: backgroundFc,

  titulares: {
    ARQ: {
      id: 1,
      nombre: "Diogo Costa",
      posicion: "Arquero",
      imagen: diogoCosta,
    },
    LD: {
      id: 2,
      nombre: "João Cancelo",
      posicion: "Defensa",
      imagen: joaoCancelo,
    },
    DFC1: {
      id: 3,
      nombre: "Rúben Dias",
      posicion: "Defensa",
      imagen: rubenDias,
    },
    DFC2: {
      id: 4,
      nombre: "Gonçalo Inácio",
      posicion: "Defensa",
      imagen: goncaloInacio,
    },
    LI: {
      id: 5,
      nombre: "Nuno Mendes",
      posicion: "Defensa",
      imagen: nunoMendes,
    },
    MC1: {
      id: 6,
      nombre: "Bernardo Silva",
      posicion: "Mediocampista",
      imagen: bernardoSilva,
    },
    MC2: {
      id: 7,
      nombre: "Bruno Fernandes",
      posicion: "Mediocampista",
      imagen: brunoFernandes,
    },
    MC3: {
      id: 8,
      nombre: "Vitinha",
      posicion: "Mediocampista",
      imagen: vitinha,
    },
    EI: {
      id: 9,
      nombre: "Rafael Leão",
      posicion: "Delantero",
      imagen: rafaelLeao,
    },
    DC: {
      id: 10,
      nombre: "Cristiano Ronaldo",
      posicion: "Delantero",
      imagen: cristianoRonaldo,
    },
    ED: {
      id: 11,
      nombre: "Pedro Neto",
      posicion: "Delantero",
      imagen: pedroNeto,
    },
  },

  suplentes: [
    {
      id: 12,
      nombre: "José Sá",
      posicion: "Arquero",
      imagen: joseSa,
    },
    {
      id: 13,
      nombre: "Diogo Dalot",
      posicion: "Defensa",
      imagen: diogoDalot,
    },
    {
      id: 14,
      nombre: "João Neves",
      posicion: "Mediocampista",
      imagen: joaoNeves,
    },
    {
      id: 15,
      nombre: "Rúben Neves",
      posicion: "Mediocampista",
      imagen: rubenNeves,
    },
    {
      id: 16,
      nombre: "João Félix",
      posicion: "Delantero / Mediocampista",
      imagen: joaoFelix,
    },
    {
      id: 17,
      nombre: "Francisco Trincão",
      posicion: "Delantero",
      imagen: franciscoTrincao,
    },
    {
      id: 18,
      nombre: "Gonçalo Ramos",
      posicion: "Delantero",
      imagen: goncaloRamos,
    },
  ],
};

export const plantillaInicial = portugalData;