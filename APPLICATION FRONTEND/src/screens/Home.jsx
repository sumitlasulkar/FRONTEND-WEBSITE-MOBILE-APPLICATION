import {Text, View, Image, Button, Pressable, SafeAreaView } from 'react-native'
import React from 'react'


// we can use navigation.replace instead of navigation.navigate
// replace is used when someone goes on one page and we never let him to back
// for example if someone press goes on settings by pressing settings button then he/ she can never come back to home page
// there are many functions like push, pop, etc; so you can see it on website

const Home =({navigation}) => {
    return(
        <View>
            < Button title="profile" onPress={()=> navigation.navigate("Profile")} />
        </View>
    )
}

export default Home