// sroll view is used to scroll diffrent containers as we done in instagram stories
// contentContainerStyle  it is a special property of scrollview to give gap between containers
// It has many properties like it




const App4 =() =>{
    

    return(
        <ScrollView contentContainerStyle={{gap:10}}>
            <View style={styles.container}><Text>Box1</Text></View>
            <View style={styles.container}><Text>Box2</Text></View>
            <View style={styles.container}><Text>Box3</Text></View>
            <View style={styles.container}><Text>Box4</Text></View>
            <View style={styles.container}><Text>Box5</Text></View>
           
        </ScrollView>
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