import React, { useEffect, useRef, useState } from "react";
import {
  SafeAreaView,
  FlatList,
  ActivityIndicator,
  Text,
  View,
} from "react-native";
import axios from "axios";
import { useNavigation, useRoute } from "@react-navigation/native";
import ProductHeader from "../Components/Product/ProductHeader";
import SearchBar from "../Components/Product/SearchBar";
import CategoryList from "../Components/Product/CategoryList";
import ProductCard from "../Components/Product/ProductCard";
import PriceFilter from "../Components/Product/PriceFilter";

const PAGE_SIZE = 6;
export default function ProductScreen() {
  const route = useRoute();

  const selectedCategoryId = route.params?.categoryId ?? 0;
  const navigation = useNavigation();

  const [categories, setCategories] = useState([{ caId: 0, title: "All" }]);
  const [active, setActive] = useState(selectedCategoryId || 0);
  const [priceFilter, setPriceFilter] = useState({
    minPrice: null,
    maxPrice: null,
  });

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [keyword, setKeyword] = useState("");

  const isFetching = useRef(false);
  const onEndReachedCalledDuringMomentum = useRef(true);

  const hasUserScrolled = useRef(false);

  const [items, setItems] = useState([]);


  // ================= CATEGORY API =================
  const getCategories = async () => {
    try {
      const res = await axios.get("http://10.0.2.2:8080/api/category");
      const result = res.data.data || res.data;
      setCategories([{ caId: 0, title: "All" }, ...result]);
      if (selectedCategoryId) {
        setActive(selectedCategoryId);
      }
    } catch (e) {
      console.log(e.message);
    }
  };

  // ================= LOAD PAGE =================
  const loadPage = async (
    pageNumber,
    category = active,
    price = priceFilter,
    search = keyword,
  ) => {
    if (isFetching.current) return;
    isFetching.current = true;

    try {
      pageNumber === 0 ? setLoading(true) : setLoadingMore(true);

       const res = await axios.get("http://10.0.2.2:8080/api/shop/plants", {
         params: {
           page: pageNumber,
           size: PAGE_SIZE,
           sort: "newest",

           keyword: search || undefined,

           categoryId: category === 0 ? undefined : category,

           minPrice: price.minPrice ?? undefined,
           maxPrice: price.maxPrice ?? undefined,
         },
       });

      setItems(res.data.items);
      setPage(res.data.page);
      setTotalPages(res.data.totalPages);
    } finally {
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);

      isFetching.current = false;
    }
  };

 useEffect(() => {
   getCategories();
 }, []);

 useEffect(() => {
   loadPage(0);
 }, [active, priceFilter, keyword]);
  
  useEffect(() => {
    if (selectedCategoryId) {
      setActive(selectedCategoryId);
    }
  }, [selectedCategoryId]);

  // ================= CATEGORY CHANGE =================
 const handleCategory = (item) => {
   setActive(item.caId);
 };
  
  const handlePriceFilter = (price) => {
    setPriceFilter(price);
  };

  const handleSearch = (text) => {
    setKeyword(text);
  };

  // ================= LOAD MORE =================
 const loadMore = () => {
   if (page + 1 >= totalPages) return;

   loadPage(page + 1, active, priceFilter, keyword);
 };

  // ================= REFRESH =================
  const onRefresh = () => {
    setRefreshing(true);
    loadPage(0, active, priceFilter, keyword);
  };

  // ================= GO PAGE CLICK =================
  const goToPage = (p) => {
    if (p === page) return;

    onEndReachedCalledDuringMomentum.current = true;
    loadPage(p, active, priceFilter, keyword);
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
        data={items}
        keyExtractor={(item) => item.plantId.toString()}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
        }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 120,
        }}
        ListHeaderComponent={
          <>
            <ProductHeader />
            <SearchBar value={keyword} onSearch={handleSearch} />
            <CategoryList
              categories={categories}
              active={active}
              setActive={handleCategory}
            />

            <PriceFilter onFilter={handlePriceFilter} />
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
