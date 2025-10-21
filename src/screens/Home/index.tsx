import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { homeStyles, mainStyles, formStyles, msgStyles } from './styles';
import { Initial } from '../../components/Initial';
import { Form } from '../../components/Form';
import { Message } from '../../components/Message';

const Home = () => {
    const [mainScreen, setMainScreen] = useState(true);
    const [formScreen, setFormScreen] = useState(false);
    const [messageScreen, setMessageScreen] = useState(false);
    const [name, setName] = useState("")

    const handleActive = () => {
        setMainScreen(false);
        setFormScreen(true);
        setMessageScreen(false);
    }

    const handleSend = (name: string) => {
        setMainScreen(false);
        setFormScreen(false);
        setMessageScreen(true);
        setName(name);

        setTimeout(() => {
            setMainScreen(true);
            setFormScreen(false);
            setMessageScreen(false);
        }, 3000);
    }

    return (
        <ScrollView contentContainerStyle={[homeStyles.container, {justifyContent: formScreen ? "flex-start" : "center"}]}>
            <View style={[mainStyles.containerMain, { display: mainScreen ? "flex" : "none"}]}>
                <Initial handle={handleActive}/>
            </View>

            <View style={[formStyles.containerForm, {display: formScreen ? "flex" : "none"}]}>
                <Form sendForm={handleSend} />
            </View>

            <View style={[msgStyles.containerMsg, {display: messageScreen ? "flex" : "none"}]}>
                <Message name={name} />
            </View>
        </ScrollView>
    );
};

export { Home };