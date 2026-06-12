import { useState } from "react";
import { ScrollView, Button } from "react-native";


import HeaderInforme from "@/components/Evaluacion_empresa/header";
import DatosPractica from "@/components/Evaluacion_empresa/datos_practica";
import EvaluacionDesempeno from "@/components/Evaluacion_empresa/evaluacion_desempeño";
import DefensaProyecto from "@/components/Evaluacion_empresa/defensa_proyecto";
import NotaFinal from "@/components/Evaluacion_empresa/nota_final";
import Comentarios from "@/components/Evaluacion_empresa/comentarios";

export default function InformeScreen() {

  const [notaDesempeno, setNotaDesempeno] = useState(0);
  const [notaDefensa, setNotaDefensa] = useState(0);
  const [detallesDesempeno, setDetallesDesempeno] =
    useState<any[]>([]);

  const [detallesDefensa, setDetallesDefensa] =
    useState<any[]>([]);
  const guardarEvaluacion = async () => {
    try {
      const notaFinal = notaDesempeno + notaDefensa;

      const body = {
        internship_id: 2,
        company_score: notaFinal,
        institution_score: 0,
        final_score: notaFinal,
        details: [
          ...detallesDesempeno,
          ...detallesDefensa,
        ],
      };

      console.log("ENVIANDO:");
      console.log(body);

      const response = await fetch(
        "http://192.168.100.6:3000/evaluations",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        }
      );

      console.log("STATUS:", response.status);

      const texto = await response.text();

      console.log("RESPUESTA:", texto);

      alert("Evaluación guardada correctamente");
    } catch (error) {
      console.error(error);
      alert("Error al guardar");
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 16,
        backgroundColor: "#F8FAFC",
      }}
    >
      <HeaderInforme />

      <DatosPractica />

      <EvaluacionDesempeno
        onNotaChange={setNotaDesempeno}
        onDetallesChange={setDetallesDesempeno}
      />

      <DefensaProyecto
        onNotaChange={setNotaDefensa}
        onDetallesChange={setDetallesDefensa}
      />
      <NotaFinal
        desempeno={notaDesempeno}
        defensa={notaDefensa}
      />
      <Comentarios />

      <Button
        title="Guardar Evaluación"
        onPress={guardarEvaluacion}
      />
    </ScrollView>
  );
}