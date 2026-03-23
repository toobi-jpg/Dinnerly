import React from "react";
import { TouchableOpacity, Text } from "react-native";

interface HistoryItemProps {
  item: string;
  onPress: (item: string) => void;
}

export function HistoryItem({ item, onPress }: HistoryItemProps) {
  return (
    <TouchableOpacity
      className="px-4 py-2.5 bg-tertiary rounded-editorial-md mr-3 mb-3"
      onPress={() => onPress(item)}
    >
      <Text className="text-base font-medium text-onTertiary">{item}</Text>
    </TouchableOpacity>
  );
}
