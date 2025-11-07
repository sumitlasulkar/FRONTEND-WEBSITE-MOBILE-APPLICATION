

// useColorScheme is used to identify color of mobile in which app is operating
// Below code changes app color as per default mobile theme as dark or white theme
// use all properties like flex, align items of css here



const App3 =() =>{
     const theme = useColorScheme()
     const isDarkMode = theme === 'dark';
     const bcolor = isDarkMode ? "white" : "black"

    return(
        <SafeAreaView style={(styles.container,{backgroundColor: bcolor})}>
        <View>
           <Text>Hello</Text>
        </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create(
    {
        container:{
            width: 100,
            height: 100,
        }
    }
)