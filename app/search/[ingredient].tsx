import React, { useEffect, useState } from "react";
import {
  View,
  TextInput,
  FlatList,
  Text,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useMealApi } from "../../hooks/useMealApi";
import { MealPreviewResponse } from "../../types";
import { MealCard } from "../../components/MealCard";
import { LoadingView } from "../../components/LoadingView";
import { ErrorView } from "../../components/ErrorView";

export default function SearchResultsScreen() {
  const { ingredient } = useLocalSearchParams<{ ingredient: string }>();
  const { data, isLoading, error, fetchData } =
    useMealApi<MealPreviewResponse>();
  const [filterText, setFilterText] = useState("");

  useEffect(() => {
    if (ingredient) {
      fetchData(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`,
      );
    }
  }, [ingredient, fetchData]);

  let filteredMeals = data?.meals || [];
  if (filterText.trim()) {
    const lowerFilter = filterText.toLowerCase();
    filteredMeals = filteredMeals.filter((meal) =>
      meal.strMeal.toLowerCase().includes(lowerFilter),
    );
  }

  if (isLoading) return <LoadingView />;
  if (error) return <ErrorView message={error} />;

  return (
    <View className="flex-1 bg-surface">
      {filteredMeals.length === 0 ? (
        <View className="flex-1 px-8 pt-12 items-center">
          <Text className="text-xl font-medium text-onSurface tracking-editorial-tight mb-2">
            The pantry is bare.
          </Text>
          <Text className="text-base text-onSurfaceVariant text-center leading-relaxed">
            We couldn't find any recipes matching your search. Try another
            query.
          </Text>
        </View>
      ) : (
        <FlatList
          className="flex-1"
          contentContainerStyle={{ padding: 24, paddingBottom: 110 }}
          keyboardShouldPersistTaps="handled"
          data={filteredMeals}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) => <MealCard meal={item} />}
        />
      )}

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
        className="absolute bottom-0 left-0 right-0 z-50"
        pointerEvents="box-none"
      >
        <View className="px-6 pb-6" pointerEvents="box-none">
          <TextInput
            className="h-14 rounded-full px-6 text-lg mb-3 bg-white/90 text-onSurface drop-shadow-md outline-none border-none"
            placeholder="Filter your collection..."
            placeholderTextColor="#00000088"
            value={filterText}
            onChangeText={setFilterText}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
