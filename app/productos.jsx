import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, FlatList, Pressable, Text, View } from "react-native";

export default function Productos() {
  const router = useRouter();

  // Estado local con productos
  const [productos, setProductos] = useState([
    { id: "123", nombre: "Coca-Cola 500ml" },
    { id: "456", nombre: "Pepsi 1L" },
  ]);

  const eliminarProducto = (id) => {
    setProductos((prev) => prev.filter((p) => p.id !== id));
    Alert.alert("Éxito", "Producto eliminado");
  };

  const modificarProducto = (id) => {
    Alert.prompt(
      "Modificar producto",
      "Nuevo nombre:",
      (nuevoNombre) => {
        if (!nuevoNombre) return;
        setProductos((prev) =>
          prev.map((p) => (p.id === id ? { ...p, nombre: nuevoNombre } : p))
        );
        Alert.alert("Éxito", "Producto modificado");
      }
    );
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontWeight: "bold", fontSize: 24, marginBottom: 12 }}>
        Gestión de Productos
      </Text>

      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 12,
              borderBottomWidth: 1,
              borderColor: "#ccc",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text>{item.nombre}</Text>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Pressable
                onPress={() => modificarProducto(item.id)}
                style={{
                  backgroundColor: "#facc15",
                  padding: 8,
                  borderRadius: 6,
                }}
              >
                <Text>✏️</Text>
              </Pressable>
              <Pressable
                onPress={() => eliminarProducto(item.id)}
                style={{
                  backgroundColor: "#ef4444",
                  padding: 8,
                  borderRadius: 6,
                }}
              >
                <Text>🗑️</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      <Pressable
        onPress={() => router.push({ pathname: "/scanner", params: { productos: JSON.stringify(productos) } })}
        style={{
          backgroundColor: "#111827",
          padding: 16,
          borderRadius: 10,
          marginTop: 20,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>
          ➕ Escanear para agregar
        </Text>
      </Pressable>

      <Pressable
        onPress={() => router.back()}
        style={{
          marginTop: 10,
          padding: 12,
          alignItems: "center",
          backgroundColor: "#ccc",
          borderRadius: 8,
        }}
      >
        <Text>⬅️ Volver</Text>
      </Pressable>
    </View>
  );
}
