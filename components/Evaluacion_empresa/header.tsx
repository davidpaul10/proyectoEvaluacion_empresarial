import { View, Text } from "react-native";

export default function HeaderInforme() {
  return (
    <View
      style={{
        backgroundColor: "#1E40AF",
        padding: 20,
        borderRadius: 12,
        marginBottom: 16,
      }}
    >
      <Text
        style={{
          color: "#fff",
          fontSize: 18,
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        INFORME DE EVALUACIÓN
      </Text>

      <Text
        style={{
          color: "#fff",
          textAlign: "center",
          marginTop: 5,
        }}
      >
        Formación práctica en entorno laboral
      </Text>
    </View>
  );
}