import React, { useEffect, useRef, useState } from "react";
import {
  SafeAreaView,
  FlatList,
  ActivityIndicator,
  Text,
  View,
} from "react-native";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";

import ProductHeader from "../Components/Product/ProductHeader";
import SearchBar from "../Components/Product/SearchBar";
import CategoryList from "../Components/Product/CategoryList";
import ProductCard from "../Components/Product/ProductCard";
import PriceFilter from "../Components/Product/PriceFilter";

export default function ProductScreen() {
  const navigation = useNavigation();

  const [categories, setCategories] = useState([{ caId: 0, title: "All" }]);
  const [active, setActive] = useState(0);

  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const isFetching = useRef(false);
  const onEndReachedCalledDuringMomentum = useRef(true);

  const hasUserScrolled = useRef(false);

  // ================= INIT =================
  useEffect(() => {
    getCategories();
    loadPage(0);
  }, []);

  // ================= CATEGORY API =================
  const getCategories = async () => {
    try {
      const res = await axios.get("http://10.0.2.2:8080/api/category");
      const result = res.data.data || res.data;
      setCategories([{ caId: 0, title: "All" }, ...result]);
    } catch (e) {
      console.log(e.message);
    }
  };

  // ================= FILTER =================
  const applyFilter = (categoryId, source) => {
    if (categoryId === 0) {
      setFiltered(source);
    } else {
      setFiltered(source.filter((p) => p.categoryId === categoryId));
    }
  };

  // ================= LOAD PAGE =================
  const loadPage = async (pageNumber) => {
    if (isFetching.current) return;
    isFetching.current = true;

    try {
      if (pageNumber === 0) setLoading(true);
      else setLoadingMore(true);

      const res = await axios.get("http://10.0.2.2:8080/api/shop/plants", {
        params: {
          sort: "newest",
          page: pageNumber,
        },
      });

      const items = res.data.items || [];
      const total = Number(res.data.totalPages || 1);

      setTotalPages(total);
      setPage(pageNumber);

      setData(items);
      applyFilter(active, items);
    } catch (e) {
      console.log(e.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
      isFetching.current = false;

      // reset momentum
      onEndReachedCalledDuringMomentum.current = true;
    }
  };

  // ================= CATEGORY CHANGE =================
  const handleCategory = (item) => {
    setActive(item.caId);
    applyFilter(item.caId, data);
  };

  // ================= LOAD MORE =================
  const loadMore = () => {
    if (!hasUserScrolled.current) return; 
    if (isFetching.current) return;
    if (loadingMore) return;
    if (page + 1 >= totalPages) return;

    loadPage(page + 1);
  };

  // ================= REFRESH =================
  const onRefresh = () => {
    setRefreshing(true);
    hasUserScrolled.current = false; // reset scroll state
    loadPage(0);
  };

  // ================= GO PAGE CLICK =================
  const goToPage = (p) => {
    hasUserScrolled.current = true; // tránh auto trigger onEndReached
    onEndReachedCalledDuringMomentum.current = true;
    loadPage(p);
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.plantId.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 120,
        }}
        ListHeaderComponent={
          <>
            <ProductHeader />
            <SearchBar data={data} onSearch={(result) => setFiltered(result)} />
            <CategoryList
              categories={categories}
              active={active}
              setActive={handleCategory}
            />
    
            <PriceFilter
              data={data}
              onFilter={(result) => setFiltered(result)}
            />
          </>
        }
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() =>
              navigation.navigate("ProductDetail", {
                plantId: item.plantId,
              })
            }
          />
        )}
        // ================= FIX IMPORTANT =================
        onScrollBeginDrag={() => {
          hasUserScrolled.current = true; // user bắt đầu scroll
        }}
        onMomentumScrollBegin={() => {
          onEndReachedCalledDuringMomentum.current = false;
        }}
        onEndReached={() => {
          if (onEndReachedCalledDuringMomentum.current) return;
          onEndReachedCalledDuringMomentum.current = true;
          loadMore();
        }}
        onEndReachedThreshold={0.5}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListFooterComponent={() => (
          <>
            {loadingMore && <ActivityIndicator size="small" color="#2E7D32" />}

            {page + 1 >= totalPages && (
              <Text style={{ textAlign: "center", margin: 10 }}>
                No more products
              </Text>
            )}

            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              {Array.from({ length: totalPages }).map((_, i) => (
                <Text
                  key={i}
                  onPress={() => goToPage(i)}
                  style={{
                    margin: 5,
                    padding: 8,
                    backgroundColor: i === page ? "#2E7D32" : "#eee",
                    color: i === page ? "#fff" : "#000",
                    borderRadius: 6,
                  }}
                >
                  {i + 1}
                </Text>
              ))}
            </View>
          </>
        )}
      />
    </SafeAreaView>
  );
}
