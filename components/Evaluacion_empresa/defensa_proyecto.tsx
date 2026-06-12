import { useState, useEffect } from "react";
import { View, Text, TextInput } from "react-native";
import Card from "./card";

interface Props {
  onNotaChange: (nota: number) => void;
  onDetallesChange: (detalles: any[]) => void;
}

const criterios = [
  "Presentación y formato",
  "Calidad de la presentación",
  "Dominio del contenido",
  "Claridad y precisión",
  "Satisfacción de la empresa",
];

export default function DefensaProyecto({
  onNotaChange,
  onDetallesChange,
}: Props) {
  const [notas, setNotas] = useState<string[]>(
    Array(criterios.length).fill("")
  );

  const suma = notas.reduce(
    (acc, nota) => acc + (Number(nota) || 0),
    0
  );

  const notaFinalDefensa = (suma * 10) / 20;

  const notaSobre3 = (notaFinalDefensa * 3) / 10;

  useEffect(() => {
    onNotaChange(notaSobre3);
  }, [notaSobre3]);

  useEffect(() => {
  const detalles = criterios.map((criterio, index) => ({
    name: criterio,
    sub_type: "DEFENSA",
    score: Number(notas[index]) || 0,
  }));

  onDetallesChange(detalles);
}, [notas]);

  return (
    <Card title="Defensa del Proyecto">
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
            placeholder="1-4"
            onChangeText={(text) => {
              const valor = Number(text);

              if (
                text === "" ||
                (!isNaN(valor) && valor >= 1 && valor <= 4)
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
          Suma criterios: {suma}
        </Text>

        <Text style={{ fontWeight: "bold" }}>
          Nota defensa: {notaFinalDefensa.toFixed(2)}
        </Text>

        <Text
          style={{
            fontWeight: "bold",
            color: "#16A34A",
          }}
        >
          Nota ponderada sobre 3: {notaSobre3.toFixed(2)}
        </Text>
      </View>
    </Card>
  );
}