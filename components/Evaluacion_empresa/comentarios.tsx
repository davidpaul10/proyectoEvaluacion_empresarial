import { TextInput } from "react-native";
import Card from "./card";

export default function Comentarios() {
  return (
    <Card title="Comentarios">
      <TextInput
        multiline
        numberOfLines={4}
        placeholder="Escriba observaciones..."
        style={{
          borderWidth: 1,
          borderColor: "#D1D5DB",
          borderRadius: 10,
          padding: 10,
          minHeight: 100,
        }}
      />
    </Card>
  );
}