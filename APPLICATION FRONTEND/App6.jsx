// Taking input from user in react native
// text input is used here
// you can use usestate hook here called as static variable these variable stores variable values that are changing
// there are many functions in TextInput

const { useState } = require("react")

// TextInput has many functions used it through react native documentation
const App3 =() =>{
     const[text, setText] = useState('')
     const[submittedText, setsubmittedText] = useState('')

     const handleSubmit=()=>{
        setsubmittedText(text);
        setText('');
     }

    return(
        <SafeAreaView style={(styles.container,{backgroundColor: bcolor})}>
        <View>
           <Text>Hello</Text>
           <TextInput
            placeholder = "enter text here"
            value = {text}
            // use to set value
            onChangeText = {setText(text)}
            // for many lines use multuiline() function
            // for giving many lines in one line format use numberOfLines()

           />
        </View>
        <Button title="submit" onPress={handleSubmit}></Button>
        {submittedText ? (<Text>Result: {submittedText}</Text>) : null }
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