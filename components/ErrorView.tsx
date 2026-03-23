import React from "react";
import { View, Text } from "react-native";

interface ErrorViewProps {
  message: string;
}

export function ErrorView({ message }: ErrorViewProps) {
  return (
    <View className="p-5 justify-center items-center">
      <Text className="text-red-500 text-base text-center">{message}</Text>
    </View>
  );
}
