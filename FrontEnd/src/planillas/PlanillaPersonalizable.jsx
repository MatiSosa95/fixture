import { useEffect, useState } from "react";
import { Box, Paper, Stack, Typography, Divider, Button } from "@mui/material";
import "./PlanillaPersonalizable.css";

const posicionesPorFormacion = {
  "4-3-3": {
    EI: { left: "18%", top: "15%" },
    DC: { left: "50%", top: "11%" },
    ED: { left: "82%", top: "15%" },

    MC1: { left: "34%", top: "34%" },
    MC2: { left: "50%", top: "40%" },
    MC3: { left: "66%", top: "34%" },

    LI: { left: "14%", top: "66%" },
    DFC1: { left: "39%", top: "69%" },
    DFC2: { left: "61%", top: "69%" },
    LD: { left: "86%", top: "66%" },

    ARQ: { left: "50%", top: "87%" },
  },

  "4-2-3-1": {
    EI: { left: "22%", top: "24%" },
    DC: { left: "50%", top: "11%" },
    ED: { left: "78%", top: "24%" },

    MC1: { left: "38%", top: "46%" },
    MC2: { left: "50%", top: "34%" },
    MC3: { left: "62%", top: "46%" },

    LI: { left: "14%", top: "66%" },
    DFC1: { left: "39%", top: "69%" },
    DFC2: { left: "61%", top: "69%" },
    LD: { left: "86%", top: "66%" },

    ARQ: { left: "50%", top: "87%" },
  },

  "4-1-4-1": {
    EI: { left: "18%", top: "30%" },
    DC: { left: "50%", top: "11%" },
    ED: { left: "82%", top: "30%" },

    MC1: { left: "36%", top: "30%" },
    MC2: { left: "50%", top: "46%" },
    MC3: { left: "64%", top: "30%" },

    LI: { left: "14%", top: "66%" },
    DFC1: { left: "39%", top: "69%" },
    DFC2: { left: "61%", top: "69%" },
    LD: { left: "86%", top: "66%" },

    ARQ: { left: "50%", top: "87%" },
  },

  "4-4-2": {
    EI: { left: "20%", top: "34%" },
    DC: { left: "42%", top: "14%" },
    ED: { left: "80%", top: "34%" },

    MC1: { left: "38%", top: "34%" },
    MC2: { left: "58%", top: "14%" },
    MC3: { left: "62%", top: "34%" },

    LI: { left: "14%", top: "66%" },
    DFC1: { left: "39%", top: "69%" },
    DFC2: { left: "61%", top: "69%" },
    LD: { left: "86%", top: "66%" },

    ARQ: { left: "50%", top: "87%" },
  },
};

const formacionesDisponibles = ["4-3-3", "4-2-3-1", "4-1-4-1", "4-4-2"];

function PlanillaPersonalizable({ seleccion, onVolver }) {
  const [titulares, setTitulares] = useState(seleccion.titulares);
  const [suplentes, setSuplentes] = useState(seleccion.suplentes);
  const [formacionActual, setFormacionActual] = useState(
    seleccion.formacion || "4-3-3"
  );

  const [titularSeleccionado, setTitularSeleccionado] = useState(null);
  const [suplenteSeleccionado, setSuplenteSeleccionado] = useState(null);

  const [dragInfo, setDragInfo] = useState(null);
  const [dragOverInfo, setDragOverInfo] = useState(null);

  useEffect(() => {
    setTitulares(seleccion.titulares);
    setSuplentes(seleccion.suplentes);
    setFormacionActual(seleccion.formacion || "4-3-3");
    setTitularSeleccionado(null);
    setSuplenteSeleccionado(null);
    setDragInfo(null);
    setDragOverInfo(null);
  }, [seleccion]);

  const limpiarSeleccion = () => {
    setTitularSeleccionado(null);
    setSuplenteSeleccionado(null);
    setDragInfo(null);
    setDragOverInfo(null);
  };

  const intercambiarTitularConSuplente = (claveTitular, idSuplente) => {
    const titularActual = titulares[claveTitular];
    const suplenteActual = suplentes.find((jugador) => jugador.id === idSuplente);

    if (!titularActual || !suplenteActual) return;

    setTitulares((prev) => ({
      ...prev,
      [claveTitular]: suplenteActual,
    }));

    setSuplentes((prev) =>
      prev.map((jugador) =>
        jugador.id === idSuplente ? titularActual : jugador
      )
    );

    limpiarSeleccion();
  };

  const intercambiarTitulares = (claveA, claveB) => {
    if (claveA === claveB) return;

    setTitulares((prev) => {
      const copia = { ...prev };
      const aux = copia[claveA];
      copia[claveA] = copia[claveB];
      copia[claveB] = aux;
      return copia;
    });

    limpiarSeleccion();
  };

  const manejarClickTitular = (clave) => {
    if (suplenteSeleccionado) {
      intercambiarTitularConSuplente(clave, suplenteSeleccionado);
      return;
    }

    if (titularSeleccionado && titularSeleccionado !== clave) {
      intercambiarTitulares(titularSeleccionado, clave);
      return;
    }

    setTitularSeleccionado((prev) => (prev === clave ? null : clave));
    setSuplenteSeleccionado(null);
  };

  const manejarClickSuplente = (id) => {
    if (titularSeleccionado) {
      intercambiarTitularConSuplente(titularSeleccionado, id);
      return;
    }

    setSuplenteSeleccionado((prev) => (prev === id ? null : id));
    setTitularSeleccionado(null);
  };

  const iniciarDragTitular = (clave) => {
    setDragInfo({ tipo: "titular", clave });
  };

  const iniciarDragSuplente = (id) => {
    setDragInfo({ tipo: "suplente", id });
  };

  const dropEnTitular = (claveDestino) => {
    if (!dragInfo) return;

    if (dragInfo.tipo === "suplente") {
      intercambiarTitularConSuplente(claveDestino, dragInfo.id);
      return;
    }

    if (dragInfo.tipo === "titular") {
      intercambiarTitulares(dragInfo.clave, claveDestino);
    }
  };

  const dropEnSuplente = (idSuplente) => {
    if (!dragInfo) return;

    if (dragInfo.tipo === "titular") {
      intercambiarTitularConSuplente(dragInfo.clave, idSuplente);
    }
  };

  const posicionesActuales =
    posicionesPorFormacion[formacionActual] || posicionesPorFormacion["4-3-3"];

  return (
    <Box component="main" className="planilla-page">
      <Box className="planilla-page-header">
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
          <Button variant="outlined" onClick={onVolver}>
            Volver
          </Button>
        </Stack>

        <Typography className="planilla-page-kicker">
          Personalización
        </Typography>

        <Typography className="planilla-page-title">
          Planilla personalizable
        </Typography>

        <Typography className="planilla-page-description">
          Elegiste {seleccion.nombre}. Armá tu alineación y cambiá titulares y
          suplentes.
        </Typography>
      </Box>

      <Box className="planilla-layout">
        <Paper className="panel-formaciones" elevation={0}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
            Formación
          </Typography>

          <Stack spacing={1.5}>
            {formacionesDisponibles.map((formacion) => (
              <Button
                key={formacion}
                variant={formacionActual === formacion ? "contained" : "text"}
                onClick={() => setFormacionActual(formacion)}
                fullWidth
                sx={{
                  justifyContent: "flex-start",
                  borderRadius: "14px",
                  fontWeight: 800,
                }}
              >
                {formacion}
              </Button>
            ))}
          </Stack>
        </Paper>

        <Box className="planilla-contenido">
          <Box className="planilla-wrap">
            <Paper className="planilla-box" elevation={0}>
              <Stack spacing={2.5}>
                <Box className="planilla-header">
                  <Typography variant="h4" sx={{ fontWeight: 800 }}>
                    {seleccion.nombre}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{ color: "#5c6680", fontWeight: 700 }}
                  >
                    Formación: {formacionActual}
                  </Typography>
                </Box>

                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    borderRadius: "18px",
                    backgroundColor: "#f7f9ff",
                    borderColor: "#e8edff",
                  }}
                >
                  <Typography
                    variant="body1"
                    className="planilla-ayuda"
                    sx={{ marginBottom: 0 }}
                  >
                    Podés intercambiar:
                    <br />
                    • titular ↔ suplente por clic
                    <br />
                    • titular ↔ titular por clic
                    <br />
                    • arrastrar y soltar entre titulares y suplentes
                  </Typography>
                </Paper>

                <Box
                  className="cancha-personalizada"
                  style={{
                    backgroundImage: `linear-gradient(rgba(7, 19, 49, 0.18), rgba(7, 19, 49, 0.18)), url(${seleccion.background})`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                  }}
                >
                  {Object.entries(titulares).map(([clave, jugador]) => (
                    <Box
                      key={jugador.id}
                      component="button"
                      type="button"
                      className={`jugador-titular ${
                        titularSeleccionado === clave ? "seleccionado" : ""
                      } ${
                        dragOverInfo?.tipo === "titular" &&
                        dragOverInfo?.id === clave
                          ? "drag-over"
                          : ""
                      }`}
                      sx={{ ...posicionesActuales[clave], padding: 0 }}
                      onClick={() => manejarClickTitular(clave)}
                      draggable
                      onDragStart={() => iniciarDragTitular(clave)}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverInfo({ tipo: "titular", id: clave });
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        dropEnTitular(clave);
                      }}
                      onDragEnd={limpiarSeleccion}
                    >
                      <div className="marco-jugador">
                        <img src={jugador.imagen} alt={jugador.nombre} />
                      </div>
                      <span>{jugador.nombre}</span>
                    </Box>
                  ))}
                </Box>

                <Divider />

                <Box className="suplentes-wrap">
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
                    Suplentes
                  </Typography>

                  <Box className="suplentes-grid">
                    {suplentes.map((jugador) => (
                      <Paper
                        key={jugador.id}
                        component="button"
                        type="button"
                        elevation={0}
                        className={`card-suplente-planilla ${
                          suplenteSeleccionado === jugador.id
                            ? "seleccionado"
                            : ""
                        } ${
                          dragOverInfo?.tipo === "suplente" &&
                          dragOverInfo?.id === jugador.id
                            ? "drag-over"
                            : ""
                        }`}
                        onClick={() => manejarClickSuplente(jugador.id)}
                        draggable
                        onDragStart={() => iniciarDragSuplente(jugador.id)}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragOverInfo({
                            tipo: "suplente",
                            id: jugador.id,
                          });
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          dropEnSuplente(jugador.id);
                        }}
                        onDragEnd={limpiarSeleccion}
                        sx={{ p: 0, borderRadius: "18px" }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "14px",
                            p: "14px",
                          }}
                        >
                          <div className="marco-suplente">
                            <img src={jugador.imagen} alt={jugador.nombre} />
                          </div>

                          <div className="info-suplente">
                            <Typography component="strong" variant="body1">
                              {jugador.nombre}
                            </Typography>
                            <Typography component="span" variant="body2">
                              {jugador.posicion}
                            </Typography>
                          </div>
                        </Box>
                      </Paper>
                    ))}
                  </Box>
                </Box>
              </Stack>
            </Paper>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default PlanillaPersonalizable;