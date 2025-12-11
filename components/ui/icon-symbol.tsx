// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
export type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
    'house.fill': 'home',
    'paperplane.fill': 'send',
    'chevron.left.forwardslash.chevron.right': 'code',
    'chevron.right': 'chevron-right',

    'alarm': 'alarm',
    'bolt': 'bolt',
    'book': 'book',
    'bookmark': 'bookmark',
    'camera': 'camera',
    'circle': 'circle',
    'clear': 'clear',
    'cloud': 'cloud',
    'crop': 'crop',
    'eject': 'eject',
    'flag': 'flag',
    'folder': 'folder',
    'forward': 'forward',
    'headphones': 'headphones',
    'hexagon': 'hexagon',
    'house': 'house',
    'info': 'info',
    'keyboard': 'keyboard',
    'lightbulb': 'lightbulb',
    'link': 'link',
    'lock': 'lock',
    'map': 'map',
    'message': 'message',
    'mic': 'mic',
    'pause': 'pause',
    'percent': 'percent',
    'person': 'person',
    'phone': 'phone',
    'photo': 'photo',
    'pin': 'pin',
    'power': 'power',
    'rectangle': 'rectangle',
    'repeat': 'repeat',
    'shield': 'shield',
    'shuffle': 'shuffle',
    'speaker': 'speaker',
    'square': 'square',
    'star': 'star',
    'stop': 'stop',
    'tag': 'tag',
    'timelapse': 'timelapse',
    'timer': 'timer',
    'tornado': 'tornado',
    'tv': 'tv',
    'umbrella': 'umbrella',
    'wifi': 'wifi'



} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
    name,
    size = 24,
    color,
    style,
}: {
    name: IconSymbolName;
    size?: number;
    color: string | OpaqueColorValue;
    style?: StyleProp<TextStyle>;
    weight?: SymbolWeight;
}) {
    return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
