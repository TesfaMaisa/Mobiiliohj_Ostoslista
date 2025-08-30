import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, FlatList, Button } from 'react-native';

export default function App() {
  const [todo,setTodo] = useState("")
  const [todos,setTodos] = useState([])
  const [text,setText] = useState(" ")

  function lisää(todo){
    if(todo.length < 1){
      alert('Kirjoita jotain')
      setTodo("")
    }else{
    setTodos([...todos,todo])
    setTodo("")
    }
  }

   function tyhjennä(){
      setTodos("")

    }
  return (
    <View style={styles.container}>
      <View style={{marginTop:200,alignItems:'center'}}>
        <Text style={{marginBottom:10}}>Ostoslista</Text>
        <TextInput placeholder='Kirjoita jotain...' style={{borderWidth:1, width:150}} keyboardAppearance='dark' returnKeyType='done' onChangeText={text => setTodo(text)} value={todo}/>   
        <View style={{flexDirection:'row'}}>
        <Button title='Lisää' onPress={()=> lisää(todo)}/>
        <Button title='Tyhjennä' onPress={()=> tyhjennä()}/>
          </View> 
        <FlatList data={todos} renderItem={({item}) => <Text style={{color:'red'}}>{item}</Text>}></FlatList>
      <StatusBar style="auto"/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ed86fbff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
