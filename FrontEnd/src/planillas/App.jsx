import { useState } from "react";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import PlanillaPersonalizable from "./planillas/PlanillaPersonalizable";

import { argentinaData } from "./planillas/argentinaData";
import { espanaData } from "./planillas/españaData";
import { franciaData } from "./planillas/franciaData";


const selecciones = [
  argentinaData,
  espanaData,
  franciaData,
  portugalData,
];

function App() {
  const [pantalla, setPantalla] = useState("inicio");
  const [seleccionActiva, setSeleccionActiva] = useState(null);

  const abrirSelector = () => {
    setPantalla("selector");
  };

  const abrirPlanilla = (seleccion) => {
    setSeleccionActiva(seleccion);
    setPantalla("planilla");
  };

  const volverAlSelector = () => {
    setPantalla("selector");
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "#f2f5ff", padding: "32px" }}>
      {pantalla === "inicio" && (
        <Stack spacing={3} alignItems="center" justifyContent="center" sx={{ minHeight: "80vh" }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: "#071331", textAlign: "center" }}>
            Módulo de planillas
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={abrirSelector}
            sx={{ borderRadius: "999px", px: 4, py: 1.5 }}
          >
            Planillas personalizables
          </Button>
        </Stack>
      )}

      {pantalla === "selector" && (
        <Box sx={{ width: "min(1100px, 92%)", margin: "0 auto", pt: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: "#071331", mb: 1 }}>
            Elegí la selección a personalizar
          </Typography>

          <Typography variant="body1" sx={{ color: "#5c6680", mb: 4 }}>
            Seleccioná una de las planillas disponibles.
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 3,
            }}
          >
            {selecciones.map((seleccion) => (
              <Paper
                key={seleccion.id}
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: "24px",
                  border: "1px solid #e8edff",
                  boxShadow: "0 18px 42px rgba(7, 19, 49, 0.12)",
                }}
              >
                <Stack spacing={2}>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>
                    {seleccion.nombre}
                  </Typography>

                  <Typography variant="body2" sx={{ color: "#5c6680" }}>
                    Formación base: {seleccion.formacion}
                  </Typography>

                  <Button
                    variant="contained"
                    onClick={() => abrirPlanilla(seleccion)}
                    sx={{ borderRadius: "999px" }}
                  >
                    Abrir planilla
                  </Button>
                </Stack>
              </Paper>
            ))}
          </Box>
        </Box>
      )}

      {pantalla === "planilla" && seleccionActiva && (
        <PlanillaPersonalizable
          seleccion={seleccionActiva}
          onVolver={volverAlSelector}
        />
      )}
    </Box>
  );
}

export default App;