import { StyleSheet } from 'react-native';

export const homeStyles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: "#eeeeee",
        alignItems: 'center',
        justifyContent: 'center'
    }
})

export const mainStyles = StyleSheet.create({
    containerMain: {
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "80%",
        gap: 15
    }
});

export const formStyles = StyleSheet.create({
    containerForm: {
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "95%",
        padding: 10,
        gap: 10,
        marginTop: 35,
    }
});

export const msgStyles = StyleSheet.create({
    containerMsg: {
        width: "95%"
    }
})