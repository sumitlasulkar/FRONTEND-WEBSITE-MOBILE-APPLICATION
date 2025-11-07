// Styling in react native 
// CSS of react native  you can say
// Same proprrtes that are present in CSS like height, width, color
// two ways of giving style
// one as in image tag
// Another one is creating object as const style and use it in safearea
// It is also done using stylesheet like done in touchabe
// stylesheet is always better option cause it load once while object reloads with every page reload so loose in performance
// All properties of CSS are used here

import {Text, View, Image, Button, Pressable, SafeAreaView } from 'react-native'


const App2 =() =>{

    const style ={
        container:{
            width: 100,
            height: 100,
            color: "red"
        }
    }
    reurn(
        
        <SafeAreaView style={style.container}>
        
            <Text style={styles.text} > Hello World </Text>
            <Image style={{width:200, height:400}} source={{uri:"urlof image"}}></Image>
            
            <Button title='press me '></Button>
            <Touchable></Touchable>
            <TouchableOpacity style={{}} onPress={() => Alert.alert("pressed")}> <Text>Button </Text> </TouchableOpacity>
            <TouchableHighlight style={styles.container}></TouchableHighlight>
            <Pressable></Pressable>

        
        </SafeAreaView>
    )
}

export default App2

const styles = StyleSheet.create(
    {
        container:{
            width: 100,
            height: 100,
            color: "red"
        },

        text:{
            width: 100,
            height: 100,
            color: "red"
        },

        button:{
            width: 100,
            height: 100,
            color: "red"
        }
    }
)