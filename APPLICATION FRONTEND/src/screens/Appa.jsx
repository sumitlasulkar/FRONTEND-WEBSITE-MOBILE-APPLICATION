import {Text, View, Image, Button, Pressable, SafeAreaView } from 'react-native'
import React from 'react'
import Home from './Home'
import Search from './Search'
import Profile from './Profile'
import { createNativeStackNavigator } from "use react native navigator url here"

// stack Navigator
//initialRouteName='Home' use to make first page
//options={{headerShown:False}} use to remove header shadow
// there are many functions in options function see on statck navigation website
// screenOptions use to apply same thing on all pages, it can easily override
const stack = createNativeStackNavigator();
const StackNavigator = () => {
    return(
        <StackNavigator initialRouteName='Home'
            screenOptions={{
                headerStyle:{
                    backgroundColor:"yellow"
                }
            }}
        >
            <Stack.Screen name='Home' component={Home} options={{headerShown:False}}/>
            <Stack.Screen name='Search' component={Search} />
            <Stack.Screen name='Profile' component={Profile} />
        </StackNavigator>
    )
}
const App =() => {
    return(
       <NavigationContainer>
         <StackNavigator />
       </NavigationContainer>
    )
}

export default Appa