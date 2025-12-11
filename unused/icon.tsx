import { IconSymbol } from "@/components/ui/icon-symbol";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

export default function Icon({
    name, 
    size=24, 
    color, 
    style
}: {
    name?: string; 
    size?: number;
    color?: string;
    style?: SymbolWeight
}) {}