import { View, Text } from "react-native";
import Card from "./card";

export default function DatosPractica() {
  return (
    <Card title="Información General">
      <Text>Empresa: Proyectos Servicios Consultoría</Text>

      <Text style={{ marginTop: 8 }}>
        Estudiante: Juan Pérez
      </Text>

      <Text style={{ marginTop: 8 }}>
        Área: Desarrollo Frontend
      </Text>

      <Text style={{ marginTop: 8 }}>
        Tutor Empresarial: Carlos López
      </Text>
    </Card>
  );
}