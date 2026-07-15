import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";

export default function PriceFilter({ onFilter }) {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleApply = () => {
    onFilter({
      minPrice: minPrice === "" ? null : Number(minPrice),
      maxPrice: maxPrice === "" ? null : Number(maxPrice),
    });
  };

  const handleReset = () => {
    setMinPrice("");
    setMaxPrice("");

    onFilter({
      minPrice: null,
      maxPrice: null,
    });
  };

  return (
    <View
      style={{
        padding: 12,
        backgroundColor: "#fff",
        borderRadius: 10,
        marginBottom: 10,
        elevation: 2,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "bold", marginBottom: 8 }}>
        Filter by Price
      </Text>

      <View style={{ flexDirection: "row", gap: 10 }}>
        <TextInput
          placeholder="Min price"
          keyboardType="numeric"
          value={minPrice}
          onChangeText={setMinPrice}
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: "#ddd",
            padding: 8,
            borderRadius: 8,
          }}
        />

        <TextInput
          placeholder="Max price"
          keyboardType="numeric"
          value={maxPrice}
          onChangeText={setMaxPrice}
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: "#ddd",
            padding: 8,
            borderRadius: 8,
          }}
        />
      </View>

      <View style={{ flexDirection: "row", marginTop: 10, gap: 10 }}>
        <TouchableOpacity
          onPress={handleApply}
          style={{
            flex: 1,
            backgroundColor: "#2E7D32",
            padding: 10,
            borderRadius: 8,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Apply</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleReset}
          style={{
            flex: 1,
            backgroundColor: "#888",
            padding: 10,
            borderRadius: 8,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Reset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
