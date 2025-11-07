import {Text, View, Image, Button, Pressable, SafeAreaView } from 'react-native'
import React from 'react'

const Profile =(navigation) => {
    return(
        <View>
            < Button title="Search" onPress={()=> navigation.navigate("Search")} />
        </View>
    )
}

export default Profile