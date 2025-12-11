import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { CalcData, initialCalcData } from '@/components/calc-data';
import { useEffect, useState } from 'react';
import type { CalcDataType } from '@/components/calc-data';
import 'react-native-reanimated';
import Storage from '@/components/storage';
import type { StorageItem } from '@/components/calc-data';

export default function RootLayout() {
    const colorScheme = useColorScheme();
    const [calcData, setCalcData] = useState<CalcDataType>(initialCalcData);
    const [history, setHistory] = useState(calcData.history);
    async function loadHistory() {
        const hist = await Storage.safeLoad('history', history);
        setHistory(hist);
    }
    useEffect(() => {
        loadHistory();
    }, []);

    return (
        <CalcData value={{
            ...calcData,
            history,
            setHistory,
            setCalcData
        }}>
            <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
                <Stack>
                    <Stack.Screen name="index" options={{ headerShown: false }} />
                    <Stack.Screen name="history" options={{ presentation: 'modal', title: 'Past Expressions' }} />
                </Stack>
                <StatusBar style="auto" />
            </ThemeProvider>
        </CalcData>
    );
}
