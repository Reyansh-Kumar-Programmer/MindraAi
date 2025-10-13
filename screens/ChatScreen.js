import React from "react";
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ChatScreen() {
  return (
    <View style={styles.container}>
      {/* Header with circular close button */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeButton}>
          <Ionicons name="close" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Ask Anything input at top left */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Ask anything..."
          placeholderTextColor="#999"
          style={styles.input}
          autoFocus
        />
      </View>

      {/* Bottom row */}
      <View style={styles.bottomRow}>
        {/* Left section: Search + Globe + Attach close together */}
        <View style={styles.leftGroup}>
          <TouchableOpacity style={[styles.iconButton, styles.searchButton]}>
            <Text style={styles.textButton}>Search</Text>
            <Ionicons name="chevron-down" size={18} color="#fff" style={{ marginLeft: 4 }} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="globe-outline" size={22} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="attach" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Right side: Mic */}
        <TouchableOpacity style={[styles.iconButton, styles.micButton]}>
          <Ionicons name="mic-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
  },
  header: {
    paddingTop: 50,
    paddingLeft: 20,
  },
  closeButton: {
    backgroundColor: "#2a2a2a",
    borderRadius: 50,
    padding: 8,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  inputContainer: {
    marginTop: 15,
    paddingLeft: 20,
  },
  input: {
    fontSize: 28,
    color: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#333",
    width: "90%",
  },
  bottomRow: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8, // keeps Search, Globe, Attach close together
  },
  iconButton: {
    backgroundColor: "#2a2a2a",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  searchButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  textButton: {
    color: "#fff",
    fontSize: 16,
  },
  micButton: {
    backgroundColor: "#2a2a2a",
  },
});
