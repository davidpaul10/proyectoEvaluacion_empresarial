import { useState, useEffect } from "react";
import { View, Text, TextInput } from "react-native";
import Card from "./card";

interface Props {
  onNotaChange: (nota: number) => void;
  onDetallesChange: (detalles: any[]) => void;
}

const criterios = [
  "Logro de objetivos",
  "Desempeño laboral",
  "Aplicación de conocimientos",
  "Comunicación",
  "Creatividad",
  "Trabajo en equipo",
];

export default function EvaluacionDesempeno({
  onNotaChange,
  onDetallesChange,
}: Props) {
  const [notas, setNotas] = useState<string[]>(
    Array(criterios.length).fill("")
  );

  const promedio =
    notas.reduce(
      (acc, nota) => acc + (Number(nota) || 0),
      0
    ) / criterios.length;

  const notaSobre7 = (promedio * 7) / 10;

  useEffect(() => {
    onNotaChange(notaSobre7);
  }, [notaSobre7]);

  useEffect(() => {
  onNotaChange(notaSobre7);
}, [notaSobre7]);

useEffect(() => {
  const detalles = criterios.map((criterio, index) => ({
    name: criterio,
    sub_type: "DESEMPENO",
    score: Number(notas[index]) || 0,
  }));

  onDetallesChange(detalles);
}, [notas]);

  return (
    <Card title="Evaluación de Desempeño">
      {criterios.map((item, index) => (
        <View
          key={index}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingVertical: 10,
            borderBottomWidth: 1,
            borderBottomColor: "#F1F5F9",
          }}
        >
          <Text
            style={{
              flex: 1,
              marginRight: 10,
            }}
          >
            {item}
          </Text>

          <TextInput
            keyboardType="numeric"
            value={notas[index]}
            placeholder="0-10"
            onChangeText={(text) => {
              const valor = Number(text);

              if (
                text === "" ||
                (!isNaN(valor) && valor >= 0 && valor <= 10)
              ) {
                const copia = [...notas];
                copia[index] = text;
                setNotas(copia);
              }
            }}
            style={{
              width: 70,
              borderWidth: 1,
              borderColor: "#CBD5E1",
              borderRadius: 8,
              padding: 8,
              textAlign: "center",
            }}
          />
        </View>
      ))}

      <View style={{ marginTop: 15 }}>
        <Text style={{ fontWeight: "bold" }}>
          Promedio: {promedio.toFixed(2)}
        </Text>

        <Text
          style={{
            fontWeight: "bold",
            color: "#1E40AF",
          }}
        >
          Nota ponderada sobre 7: {notaSobre7.toFixed(2)}
        </Text>
      </View>
    </Card>
  );
}