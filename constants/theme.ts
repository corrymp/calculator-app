/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';
       const black_l = 'rgb( 0,  0,  0)';
       const black_d = 'rgb(10, 10, 10)';
    const offBlack_l = 'rgb(16, 16, 16)';
    const offBlack_d = 'rgb(15, 15, 15)';
 const rusticBlack_l = 'rgb(25, 25, 55)';
 const rusticBlack_d = 'rgb(15, 15, 45)';
       const white_l = 'rgb(255, 255, 255)';
       const white_d = 'rgb(245, 245, 245)';
    const offWhite_l = 'rgb(239, 239, 239)';
    const offWhite_d = 'rgb(228, 228, 228)';
 const rusticWhite_l = 'rgb(235, 235, 200)';
 const rusticWhite_d = 'rgb(225, 225, 190)';
const            red = 'rgb(155, 0, 0)';

const brightYellow_l = 'rgb(255, 255, 175)';
const brightYellow_d = 'rgb(223, 223, 143)';
const          tan_l = 'rgb(245, 245, 220)';
const          tan_d = 'rgb(163, 163, 147)';
const   lightGreen_l = 'rgb(127, 159, 155)';
const   lightGreen_d = 'rgb(64, 80, 78)';
const  mediumGreen_l = 'rgb(80, 143, 145)';
const  mediumGreen_d = 'rgb(40, 72, 73)';
const    darkGreen_l = 'rgb(13, 88, 97)';
const    darkGreen_d = 'rgb(7, 44, 49)';

export const Colors = {
  light: {
    text: rusticBlack_l,
    background: darkGreen_l,
    tint: mediumGreen_l,
    icon: lightGreen_l,
    tabIconDefault: rusticBlack_l,
    tabIconSelected: rusticWhite_l,
  },
  dark: {
    text: rusticBlack_d,
    background: darkGreen_d,
    tint: brightYellow_d,
    icon: tan_d,
    tabIconDefault: tan_d,
    tabIconSelected: rusticWhite_d,
  },
  any: {
    black: { light: black_l, dark: black_d },
    offBlack: { light: offBlack_l, dark: offBlack_d },
    rusticBlack: { light: rusticBlack_l, dark: rusticBlack_d },
    white: { light: white_l, dark: white_d },
    offWhite: { light: offWhite_l, dark: offWhite_d },
    rusticWhite: { light: rusticWhite_l, dark: rusticWhite_d },
    brightYellow: { light: brightYellow_l, dark: brightYellow_d },
    tan: { light: tan_l, dark: tan_d },
    lightGreen: { light: lightGreen_l, dark: lightGreen_d },
    mediumGreen: { light: mediumGreen_l, dark: mediumGreen_d },
    darkGreen: { light: darkGreen_l, dark: darkGreen_d },
    red
  }
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
