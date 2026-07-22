import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { Rating } from "react-native-ratings";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";

export default function ReviewScreen({ route, navigation }) {
  const { order } = route.params;

  const [loadingPlant, setLoadingPlant] = useState(null);

  const [reviews, setReviews] = useState(() => {
    const obj = {};

    order.items.forEach((item) => {
      obj[item.plantId] = {
        rating: 5,
        title: "",
        comment: "",
        image: null,
      };
    });

    return obj;
  });

  const updateReview = (plantId, field, value) => {
    setReviews((prev) => ({
      ...prev,
      [plantId]: {
        ...prev[plantId],
        [field]: value,
      },
    }));
  };

  const submitReview = async (item) => {
    try {
      setLoadingPlant(item.plantId);

      const token = await AsyncStorage.getItem("token");

      const review = reviews[item.plantId];

      const form = new FormData();

      if (review.image) {
        const filename = review.image.split("/").pop();
        const ext = filename.split(".").pop();

        form.append("imageFile", {
          uri: review.image,
          name: filename,
          type: `image/${ext}`,
        });
      }

      await axios.post("http://10.0.2.2:8080/api/user/reviews", form, {
        params: {
          orderId: order.orderId,
          plantId: item.plantId,
          rating: review.rating,
          title: review.title,
          comment: review.comment,
        },
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
          "Content-Type": "multipart/form-data",
        },
      });

      Alert.alert("Thành công", "Đánh giá thành công.");
    } catch (err) {
      console.log(err.response?.data || err.message);

      Alert.alert(
        "Lỗi",
        err.response?.data?.message || "Không thể gửi đánh giá.",
      );
    } finally {
      setLoadingPlant(null);
    }
  };

  const renderItem = ({ item }) => {
    const review = reviews[item.plantId];
    const pickImage = async (plantId) => {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert("Thông báo", "Bạn cần cấp quyền truy cập ảnh.");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        updateReview(plantId, "image", result.assets[0].uri);
      }
    };
    return (
      <View style={styles.card}>
        <View style={styles.productRow}>
          <Image source={{ uri: item.imageUrl }} style={styles.image} />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.plantTitle}</Text>

            <Text style={styles.qty}>Số lượng: {item.quantity}</Text>
          </View>
        </View>

        <Rating
          imageSize={28}
          startingValue={review.rating}
          onFinishRating={(value) =>
            updateReview(item.plantId, "rating", value)
          }
          style={{ marginTop: 15 }}
        />

        <TextInput
          placeholder="Tiêu đề"
          value={review.title}
          onChangeText={(text) => updateReview(item.plantId, "title", text)}
          style={styles.input}
        />

        <TextInput
          placeholder="Chia sẻ cảm nhận của bạn..."
          multiline
          value={review.comment}
          onChangeText={(text) => updateReview(item.plantId, "comment", text)}
          style={[styles.input, styles.comment]}
        />

        <TouchableOpacity
          style={styles.imageButton}
          onPress={() => pickImage(item.plantId)}
        >
          <Text style={styles.imageButtonText}>
            {review.image ? "Đổi ảnh" : "Chọn ảnh"}
          </Text>
        </TouchableOpacity>

        {review.image && (
          <Image source={{ uri: review.image }} style={styles.preview} />
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={() => submitReview(item)}
          disabled={loadingPlant === item.plantId}
        >
          {loadingPlant === item.plantId ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Gửi đánh giá</Text>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#222" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Đánh giá đơn hàng</Text>

        <View style={{ width: 40 }} />
      </View>
      <FlatList
        data={order.items}
        keyExtractor={(item) => item.plantId.toString()}
        renderItem={renderItem}
        ListHeaderComponent={
          <View style={{ marginBottom: 20 }}>
            <Text style={styles.orderId}>Mã đơn: {order.orderId}</Text>
          </View>
        }
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 40,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 14,
    elevation: 3,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
    },
  
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingTop: 40,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },

  orderId: {
    marginTop: 5,
    color: "#666",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 18,
    elevation: 2,
  },

  productRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 12,
  },

  name: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222",
  },

  qty: {
    marginTop: 5,
    color: "#666",
  },

  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 15,
    backgroundColor: "#FFF",
  },

  comment: {
    minHeight: 100,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: "#2E7D32",
    marginTop: 18,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },

  imageButton: {
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#2E7D32",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },

  imageButtonText: {
    color: "#2E7D32",
    fontWeight: "700",
  },

  preview: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginTop: 15,
    alignSelf: "center",
  },
});
