import { StyleSheet } from 'react-native';

export const formStyles = StyleSheet.create({
    logo: {
        width: 90,
        height: 50,
        resizeMode: "contain",
        alignSelf: "flex-start"
    },
    labelStyle: {
        fontSize: 18,
        color: "#000",
        alignSelf: "flex-start"
    },
    inputStyle: {
        width: "100%",
        padding: 10,
        fontSize: 16,
        borderColor: "#000",
        borderWidth: 1,
        borderRadius: 5,
    },
    textAreaStyle: {
        width: "100%",
        height: 100,
        padding: 5,
        fontSize: 16,
        borderColor: "#000",
        borderWidth: 1,
        borderRadius: 5,
        textAlignVertical: "top"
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