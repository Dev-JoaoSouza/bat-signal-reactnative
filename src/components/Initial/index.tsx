import React from 'react';
import { initialStyles } from "./styles";
import { Image, Pressable, Text } from 'react-native';
import batImage from '../../../assets/batman.png';
import { IInitial } from './types';

const Initial = ({handle}: IInitial) => {
    return(
        <>
            <Image source={batImage} style={initialStyles.image}/>
            <Pressable 
                style={initialStyles.button}
                onPress={handle}
            >
                <Text style={initialStyles.buttonText}>Active Bat Signal</Text>
            </Pressable>
        </>
    )
};

export { Initial };