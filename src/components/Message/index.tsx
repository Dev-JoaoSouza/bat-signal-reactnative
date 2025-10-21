import { Text } from 'react-native';
import { msgStyles } from './styles';
import { IMessage } from './types';

const Message = ({name}: IMessage) => {
    return(
        <Text style={msgStyles.message}>{name.trim()} sua mensagem foi enviada</Text>
    )
};

export { Message };