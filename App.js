import { ExpoRoot } from "expo-router";
import { PaperProvider, MD3DarkTheme } from "react-native-paper";

const theme = {
    ...MD3DarkTheme,
    colors: {
        ...MD3DarkTheme.colors,
        primary: '#373737',
        secondary: '#6773ff',
    },
};

export default function App() {
    const context = require.context("./app");


    return (
        <PaperProvider theme={theme}>
            <ExpoRoot context={context} />
        </PaperProvider>
    );
}