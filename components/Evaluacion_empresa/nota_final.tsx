import { View, Text } from "react-native";

interface Props {
  desempeno: number;
  defensa: number;
}

export default function NotaFinal({
  desempeno,
  defensa,
}: Props) {
  const total = desempeno + defensa;

  return (
    <View
      style={{
        backgroundColor: "#10B981",
        padding: 20,
        borderRadius: 12,
        marginBottom: 16,
      }}
    >
      <Text
        style={{
          color: "white",
          textAlign: "center",
          fontSize: 16,
        }}
      >
        NOTA FINAL EMPRESA
      </Text>

      <Text
        style={{
          color: "white",
          textAlign: "center",
          fontSize: 32,
          fontWeight: "bold",
        }}
      >
        {total.toFixed(2)}
      </Text>

      <Text
        style={{
          color: "white",
          textAlign: "center",
          marginTop: 5,
        }}
      >
        {desempeno.toFixed(2)} + {defensa.toFixed(2)}
      </Text>
    </View>
  );
}