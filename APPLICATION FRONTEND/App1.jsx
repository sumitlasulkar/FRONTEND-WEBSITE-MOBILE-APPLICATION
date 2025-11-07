import {Text, View, Image, Button, Pressable, SafeAreaView } from 'react-native'


// view is similar as div 
// text used to write and showw text it is necessary we cannot write text without text 
// Image s used to embedded image in app
// button 
// touchable is advanced of button , onpress used to change things when button is pressed
// many touchable are present
// Pressable is most advanced button it provides multiple function
//</SafeAreaView> it is used to avoid camera areas or areas where ui going to be hide
// to add icons in react native we use react native vector icon library
// install its through its official website
// we need to setup as per given website
// check video for react icons 
// import it and use it as per need


const App1 =() =>{
    reurn(
        <SafeAreaView>
        <View>
            <Text> Hello World </Text>
            <Image style={{width:200, height:400}} source={{uri:"urlof image"}}></Image>
            <Button title='press me '></Button>
            <Touchable></Touchable>
            <TouchableOpacity style={{}} onPress={() => Alert.alert("pressed")}> <Text>Button </Text> </TouchableOpacity>
            <TouchableHighlight></TouchableHighlight>
            <Pressable></Pressable>

        </View>
        </SafeAreaView>
    )
}

export default App1