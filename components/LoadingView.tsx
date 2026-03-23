import React from "react";
import { View, ActivityIndicator } from "react-native";

export function LoadingView() {
  return (
    <View className="flex-1 justify-center items-center min-h-[200px]">
      <ActivityIndicator size="large" color="#0000ff" />
    </View>
  );
}
