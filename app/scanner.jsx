import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, View } from "react-native";

export default function Scanner() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  if (!permission) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Se necesita permiso de cámara</Text>
        <Pressable
          onPress={requestPermission}
          style={{
            backgroundColor: "black",
            padding: 12,
            borderRadius: 8,
            marginTop: 10,
          }}
        >
          <Text style={{ color: "white" }}>Conceder permiso</Text>
        </Pressable>
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }) => {
    if (scanned) return;
    setScanned(true);

    Alert.prompt(
      "Producto detectado",
      `Código: ${data}\n\nIngrese un nombre para el producto:`,
      (nombre) => {
        if (!nombre) {
          Alert.alert("Cancelado", "No se guardó el producto");
          return;
        }

        // Simulación de guardado (puede pasarse con params a productos.jsx)
        Alert.alert("Éxito", `Producto agregado:\n${nombre}`);
        router.back();
      }
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ flex: 1 }}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "ean13", "ean8", "upc_a", "upc_e"],
        }}
        onBarcodeScanned={handleBarCodeScanned}
      />

      {scanned && (
        <Pressable
          onPress={() => setScanned(false)}
          style={{
            position: "absolute",
            bottom: 40,
            alignSelf: "center",
            backgroundColor: "black",
            padding: 12,
            borderRadius: 10,
          }}
        >
          <Text style={{ color: "white" }}>Escanear de nuevo</Text>
        </Pressable>
      )}
    </View>
  );
}
