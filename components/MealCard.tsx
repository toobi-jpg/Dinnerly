import React from "react";
import { TouchableOpacity, Text, Image, View } from "react-native";
import { Link } from "expo-router";
import { MealPreview } from "../types";

interface MealCardProps {
  meal: MealPreview;
}

export function MealCard({ meal }: MealCardProps) {
  return (
    <Link href={`/recipe/${meal.idMeal}`} asChild>
      <TouchableOpacity className="flex-row mb-6 bg-surfaceContainerLow rounded-editorial-lg">
        <Image
          className="w-[120px] h-[120px] bg-surfaceContainerHighest rounded-tl-editorial-lg rounded-br-editorial-lg rounded-tr-editorial-md rounded-bl-editorial-md overflow-hidden"
          source={{ uri: meal.strMealThumb }}
        />
        <View className="flex-1 p-5 justify-center">
          <Text
            className="text-lg font-bold text-onSurface tracking-editorial-tight"
            numberOfLines={2}
          >
            {meal.strMeal}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
}
