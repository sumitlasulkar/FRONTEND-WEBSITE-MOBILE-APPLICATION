// Flatlist is used to scroll diffrent containers as we done in instagram stories
// It has any properties like it
// ItemSeparatorComponent usseto seperate given component
// keyExtractor gives uniue identity to every item
// Flatlist also has many properties use it in project by more practice

const dummy= [
    {id:1, name:"muskan3"},
    {id:2, name:"muskan3"},
    {id:3, name:"muskan3"},
    {id:3, name:"muskan3"}
]

const App5 = () => {
    <View style = {styles.container}>
        <FlatList 
            data={dummy}
            renderItem={({item}) =>{
                <View style={styles.card}>
                   <Text>name</Text>
                </View>
            }}
            keyExtractor={item => item.id}
            ItemSeparatorComponent={<view style={{heigh:10}} />}
        />
        
    </View>
}


const styles = StyleSheet.create(
    {
        container:{
            width: 100,
            height: 100,
        }
    }
)

export default  App5