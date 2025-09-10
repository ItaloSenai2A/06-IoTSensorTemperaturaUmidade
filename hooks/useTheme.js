import { useColorScheme} from "react-native"
import { lightTheme } from "../themes/light";
import { darkTheme} from "../themes/dark"

export const useTheme = () => {
    const scheme = useColorScheme();
    return scheme === "dark" ? darkTheme : lightTheme
}