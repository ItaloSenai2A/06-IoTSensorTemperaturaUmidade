import React, { memo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../hooks/useTheme";

const SensorCard = (props) => {
  const styles = createStyles(useTheme());

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.icon}>
          <Text style={styles.iconText}>{props.icon}</Text>
        </View>
        <Text style={styles.cardTitle}>{props.title}</Text>
      </View>

      <View style={styles.valueDisplay}>
        <Text style={styles.value}>
          {props.value !== null ? props.value.toFixed(1) : "--"}
        </Text>
        <Text style={styles.unit}>{props.unit}</Text>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${props.progress || 0}%` }]} />
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>🔽 Mínima</Text>
          <Text style={styles.statValue}>
            {props.min !== null
              ? `${props.min.toFixed(1)}${props.unit}`
              : `--${props.unit}`}
          </Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>🔼 Máxima</Text>
          <Text style={styles.statValue}>
            {props.max !== null
              ? `${props.max.toFixed(1)}${props.unit}`
              : `--${props.unit}`}
          </Text>
        </View>
      </View>
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    card: {
      flex: 1,
      backgroundColor: theme.card,
      padding: 20,
      borderRadius: 20,
      marginVertical: 12,
      marginHorizontal: 16,
      shadowColor: theme.shadow,
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 5,
    },
    cardHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 15,
    },
    icon: {
      marginRight: 10,
    },
    iconText: {
      fontSize: 26,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: theme.text,
    },
    valueDisplay: {
      flexDirection: "row",
      alignItems: "flex-end",
      justifyContent: "center",
      marginBottom: 12,
    },
    value: {
      fontSize: 36,
      fontWeight: "bold",
      color: theme.accent,
    },
    unit: {
      fontSize: 16,
      marginLeft: 5,
      color: theme.text,
    },
    progressBar: {
      height: 8,
      backgroundColor: theme.progressBg,
      borderRadius: 10,
      overflow: "hidden",
      marginVertical: 10,
    },
    progressFill: {
      height: "100%",
      backgroundColor: theme.accent,
      borderRadius: 10,
    },
    stats: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 10,
    },
    stat: {
      alignItems: "center",
    },
    statLabel: {
      fontSize: 14,
      color: theme.label,
    },
    statValue: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.accent,
    },
  });

export default memo(SensorCard);

