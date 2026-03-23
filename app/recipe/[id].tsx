import React, { useEffect } from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useMealApi } from "../../hooks/useMealApi";
import { MealDetailResponse } from "../../types";
import { LoadingView } from "../../components/LoadingView";
import { ErrorView } from "../../components/ErrorView";

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading, error, fetchData } =
    useMealApi<MealDetailResponse>();

  useEffect(() => {
    if (id) {
      fetchData(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    }
  }, [id, fetchData]);

  if (isLoading) return <LoadingView />;
  if (error) return <ErrorView message={error} />;
  if (!data?.meals || data.meals.length === 0) {
    return <ErrorView message="Recipe not found" />;
  }

  const meal = data.meals[0];

  return (
    <ScrollView className="flex-1 bg-surface" bounces={false}>
      <View className="relative w-full h-[380px]">
        <Image
          className="w-full h-full bg-surfaceContainerHighest"
          source={{ uri: meal.strMealThumb }}
          resizeMode="cover"
        />
      </View>
      
      <View className="flex-1 bg-surface px-6 pt-8 -mt-10 rounded-t-[32px]">
        <Text className="text-4xl font-extrabold text-onSurface mb-5 tracking-editorial-tight leading-10">
          {meal.strMeal}
        </Text>

        <View className="flex-row flex-wrap mb-10">
          <Text className="bg-tertiary px-4 py-2 rounded-editorial-md text-onTertiary font-semibold mr-3 mb-3 overflow-hidden">
            {meal.strCategory}
          </Text>
          <Text className="bg-tertiary px-4 py-2 rounded-editorial-md text-onTertiary font-semibold mr-3 mb-3 overflow-hidden">
            {meal.strArea}
          </Text>
        </View>

        <Text className="text-2xl font-bold mb-4 text-onSurface tracking-editorial-tight">
          The Method
        </Text>
        <View className="h-[6px] w-[50px] bg-primary rounded-full mb-8" />
        
        <Text className="text-lg leading-[1.8rem] text-onSurfaceVariant pb-12">
          {meal.strInstructions}
        </Text>
      </View>
    </ScrollView>
  );
}
