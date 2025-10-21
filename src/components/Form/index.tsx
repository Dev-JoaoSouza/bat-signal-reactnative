import React, { useState } from 'react';
import batLogo from '../../../assets/logo.png';
import { Image, Pressable, Text, TextInput } from 'react-native';
import { formStyles } from './styles';
import { IForm } from './types';

const Form = ({sendForm}: IForm) => {
    const [nameValue, setNameValue] = useState("");
    const [phoneValue, setPhoneValue] = useState("");
    const [locationValue, setLocationValue] = useState("");
    const [observations, setObservations] = useState("");

    const handleSend = () => {
        sendForm(nameValue)
        setNameValue("");
        setPhoneValue("");
        setLocationValue("");
        setObservations("");
    }

    return(
        <>
            <Image source={batLogo} style={formStyles.logo}/>
            <Text style={formStyles.labelStyle}>Nome:</Text>
            <TextInput
                style={formStyles.inputStyle}
                value={nameValue}
                placeholder="Insira seu nome"
                onChangeText={setNameValue}
            />
            <Text style={formStyles.labelStyle}>Telefone:</Text>
            <TextInput
                style={formStyles.inputStyle}
                value={phoneValue}
                placeholder="Insira seu telefone"
                onChangeText={setPhoneValue}
            />
            <Text style={formStyles.labelStyle}>Localização:</Text>
            <TextInput
                multiline={true}
                style={formStyles.textAreaStyle}
                value={locationValue}
                placeholder="Insira sua localização"
                onChangeText={setLocationValue}
            />
            <Text style={formStyles.labelStyle}>Observações:</Text>
            <TextInput
                multiline={true}
                style={formStyles.textAreaStyle}
                value={observations}
                placeholder="Insira as observações"
                onChangeText={setObservations}
            />
            <Pressable
                style={formStyles.button}
                onPress={handleSend}
            >
                <Text style={formStyles.buttonText}>Enviar</Text>
            </Pressable>
        </>
    )
};

export { Form };