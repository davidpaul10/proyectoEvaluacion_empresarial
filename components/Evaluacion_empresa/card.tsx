import { View, Text } from "react-native";

interface Props {
  title: string;
  children: React.ReactNode;
}

export default function Card({
  title,
  children,
}: Props) {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#E5E7EB",
      }}
    >
      <Text
        style={{
          fontSize: 16,
          fontWeight: "700",
          marginBottom: 12,
          color: "#1E3A8A",
        }}
      >
        {title}
      </Text>

      {children}
    </View>
  );
}