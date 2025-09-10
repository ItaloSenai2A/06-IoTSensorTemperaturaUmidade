import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import SensorCard from "./components/SensorCard";
import { useTheme } from "./hooks/useTheme";
import mqtt from "mqtt";

// Polyfills
import { Buffer } from "buffer";
import process from "process";
import { decode, encode } from "base-64";

if (!global.Buffer) global.Buffer = Buffer;
if (!global.process) global.process = process;
if (!global.atob) global.atob = decode;
if (!global.btoa) global.btoa = encode;

export default function App() {
  const theme = useTheme();
  const styles = createStyles(theme);

  const [temperature, setTemperature] = useState(null);
  const [humidity, setHumidity] = useState(null);
  const [tempMin, setTempMin] = useState(null);
  const [tempMax, setTempMax] = useState(null);
  const [humMin, setHumMin] = useState(null);
  const [humMax, setHumMax] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const MQTT_URL = "ws://broker.hivemq.com:8000/mqtt";
  const MQTT_TOPIC = "profcastello/temperatura";
  const mqttClient = useRef(null);

  useEffect(() => {
    const client = mqtt.connect(MQTT_URL);
    mqttClient.current = client;

    client.on("connect", () => {
      setIsConnected(true);
      client.subscribe(MQTT_TOPIC);
    });

    client.on("message", (topic, message) => {
      try {
        const data = JSON.parse(message.toString());
        if (
          typeof data.temperatura === "number" &&
          typeof data.umidade === "number"
        ) {
          updateSensorData(data.temperatura, data.umidade);
        }
      } catch {}
    });

    client.on("error", () => setIsConnected(false));
    client.on("close", () => setIsConnected(false));

    return () => {
      client.end(true);
    };
  }, []);

  const updateSensorData = (temp, hum) => {
    setTemperature(temp);
    if (tempMin === null || temp < tempMin) setTempMin(temp);
    if (tempMax === null || temp > tempMax) setTempMax(temp);

    setHumidity(hum);
    if (humMin === null || hum < humMin) setHumMin(hum);
    if (humMax === null || hum > humMax) setHumMax(hum);
  };

  const getTemperatureProgress = () => {
    if (temperature === null) return 0;
    return Math.max(0, Math.min(100, ((temperature + 10) / 60) * 100));
  };

  const getHumidityProgress = () => {
    return humidity || 0;
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar style={theme.mode === "dark" ? "light" : "dark"} />

      <ScrollView
        contentContainerStyle={[styles.scrollContainer, { paddingTop: 70 }]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.accent}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>📊 Dashboard IoT</Text>
          <View style={styles.connectionStatus}>
            <Text style={styles.connectionText}>
              {isConnected ? "🟢 Conectado" : "🔴 Desconectado"}
            </Text>
          </View>
        </View>

        <SensorCard
          title="Temperatura"
          value={temperature}
          unit="°C"
          icon="🌡️"
          progress={getTemperatureProgress()}
          min={tempMin}
          max={tempMax}
        />

        <SensorCard
          title="Umidade"
          value={humidity}
          unit="%"
          icon="💧"
          progress={getHumidityProgress()}
          min={humMin}
          max={humMax}
        />
      </ScrollView>
    </View>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    scrollContainer: {
      paddingBottom: 20,
    },
    header: {
      alignItems: "center",
      marginBottom: 25,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: "700",
      color: theme.accent,
    },
    connectionStatus: {
      marginTop: 6,
      paddingVertical: 6,
      paddingHorizontal: 14,
      borderRadius: 15,
      backgroundColor: theme.infoBg,
      borderWidth: 1,
      borderColor: theme.infoBorder,
    },
    connectionText: {
      fontSize: 14,
      fontWeight: "600",
      color: theme.text,
    },
  });
