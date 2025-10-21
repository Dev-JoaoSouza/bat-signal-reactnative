import { StyleSheet } from 'react-native';

export const initialStyles = StyleSheet.create({
    image: {
        width: "100%",
        height: 250,
        resizeMode: "contain",
    },
    button: {
        width: "100%",
        borderRadius: 10,
        backgroundColor: "#000000",
        paddingHorizontal: 15,
        paddingVertical: 10
    },
    buttonText: {
        fontSize: 18,
        color: "#ffffff",
        textAlign: "center"
    }
});