// sending data from one to another page
import {Text, View, Image, Button, Pressable, SafeAreaView } from 'react-native'
import React from 'react'

const Profile2 =(navigation, route) => {
    const {id, name} = route.params
    return(
        <View>
            <Text>id: {id} , Name:{name}</Text>
            < Button title="Search" onPress={()=> navigation.navigate("Search")} />
        </View>
    )
}

export default Profile2