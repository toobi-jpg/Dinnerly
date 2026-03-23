import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { HistoryItem } from "../components/HistoryItem";

export default function HomeScreen() {
  const [ingredient, setIngredient] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  const handleSearch = (searchTerm: string) => {
    const term = searchTerm.trim();
    if (!term) return;

    if (!history.includes(term)) {
      let newHistory = [term, ...history];
      if (newHistory.length > 10) {
        newHistory = newHistory.slice(0, 10);
      }
      setHistory(newHistory);
    }

    setIngredient("");
    router.push(`/search/${term}`);
  };

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        className="flex-1 px-6 pt-8"
        contentContainerStyle={{ paddingBottom: 140 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-2xl font-bold text-onSurface tracking-editorial-tight">
            Recent Searches
          </Text>
          {history.length > 0 && (
            <TouchableOpacity
              onPress={() => setHistory([])}
              className="bg-surfaceContainerHighest w-8 h-8 rounded-full items-center justify-center"
            >
              <Text className="text-onSurfaceVariant text-sm font-bold">✕</Text>
            </TouchableOpacity>
          )}
        </View>
        {history.length === 0 ? (
          <Text className="text-onSurfaceVariant italic text-lg leading-relaxed mt-2">
            Your recent ingredients will appear here.
          </Text>
        ) : (
          <View className="flex-row flex-wrap">
            {history.map((item) => (
              <HistoryItem key={item} item={item} onPress={handleSearch} />
            ))}
          </View>
        )}
      </ScrollView>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
        className="absolute bottom-0 left-0 right-0 z-50"
        pointerEvents="box-none"
      >
        <View className="px-6 pb-6" pointerEvents="box-none">
          <TextInput
            className="h-14 rounded-full px-6 text-lg mb-3 bg-white text-onSurface drop-shadow-md outline-none border-none"
            placeholder="What are you craving?"
            placeholderTextColor="#00000088"
            value={ingredient}
            onChangeText={setIngredient}
            onSubmitEditing={() => handleSearch(ingredient)}
            returnKeyType="search"
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
