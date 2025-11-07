import {Text, View, Image, Button, Pressable, SafeAreaView } from 'react-native'
import React from 'react'
import Home from './Home'
import Search from './Search'
import Profile from './Profile'
import { createBottomTabNavigator } from "use react native navigator url here"

// tab navigator
// all options of stack navigator are present here
// there  are drawer navigator you can use it is much similar like it
const Tab = createBottomTabNavigator();
function TabNavigator(){
    return(
        <Tab.TabNavigator>
            <Tab.Screen name='Home' component={Home} options={{headerShown:False}}/>
            <Tab.Screen name='Search' component={Search} />
            <Tab.Screen name='Profile' component={Profile} />
        </Tab.TabNavigator>
    );
}
const App =() => {
    return(
       <NavigationContainer>
         <TabNavigator />
       </NavigationContainer>
    )
}

export default Appb