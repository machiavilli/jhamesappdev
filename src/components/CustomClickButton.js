import React, {useState} from 'react';
import { TouchableOpacity, Text, Alert, View } from 'react-native';

export default function CustomClickButton(){
    const [clicked, setclicked] = useState(false); 
    const handlePress = () => {
        Alert.alert("ah daddi");
        setclicked(true);

    };
    return (
        <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
            <Text>Click Me</Text>
        </TouchableOpacity>
    );
};