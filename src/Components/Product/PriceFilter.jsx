import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";

export default function PriceFilter({ data = [], onFilter }) {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleFilter = () => {
    const min = minPrice === "" ? 0 : Number(minPrice);
    const max = maxPrice === "" ? Number.MAX_SAFE_INTEGER : Number(maxPrice);

    const result = data.filter((item) => {
      // 👉 CHỌN GIÁ ĐẠI DIỆN
      // bạn có thể đổi sang maxPrice hoặc (min+max)/2 nếu muốn
      const price = item.minPrice;

      return price >= min && price <= max;
    });

    onFilter && onFilter(result);
  };

  const resetFilter = () => {
    setMinPrice("");
    setMaxPrice("");
    onFilter && onFilter(data);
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
          onPress={handleFilter}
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
          onPress={resetFilter}
          style={{
            flex: 1,
            backgroundColor: "#999",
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
