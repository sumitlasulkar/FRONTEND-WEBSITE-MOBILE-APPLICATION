// sending data from one to another page

import {Text, View, Image, Button, Pressable, SafeAreaView } from 'react-native'
import React from 'react'

const Home2 =({navigation}) => {
    return(
        <View>
            < Button title="profile" onPress={()=> navigation.navigate("Profile", {id:1, name:'Lolu'})} />
        </View>
    )
}

export default Home2