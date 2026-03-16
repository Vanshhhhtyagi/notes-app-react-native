import { useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";

export default function App(){

const [user,setUser] = useState(null);
const [username,setUsername] = useState("");
const [password,setPassword] = useState("");

const [note,setNote] = useState("");
const [notes,setNotes] = useState([]);

const login = () =>{
  if(username && password){
    setUser(username);
  }
};

const addNote = () =>{
  if(note.trim() === "") return;

  setNotes([...notes,{
    id:Date.now().toString(),
    text:note
  }]);

  setNote("");
};

const deleteNote = (id)=>{
  setNotes(notes.filter(n=>n.id!==id));
};

if(!user){
  return(

<View style={styles.container}>

<Text style={styles.title}>Login / Signup</Text>

<TextInput
placeholder="Username"
value={username}
onChangeText={setUsername}
style={styles.input}
/>

<TextInput
placeholder="Password"
value={password}
onChangeText={setPassword}
style={styles.input}
/>

<Button title="Login / Signup" onPress={login} />

</View>

  );
}

return(

<View style={styles.container}>

<Text style={styles.title}>Welcome {user}</Text>

<Text style={styles.subtitle}>My Notes</Text>

<TextInput
placeholder="Write a note..."
value={note}
onChangeText={setNote}
style={styles.input}
/>

<Button title="Add Note" onPress={addNote} />

<FlatList
data={notes}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(

<View style={styles.noteItem}>

<Text>{item.text}</Text>

<Button
title="Delete"
onPress={()=>deleteNote(item.id)}
/>

</View>

)}
/>

</View>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
padding:40,
backgroundColor:"#fff"
},

title:{
fontSize:28,
marginBottom:20
},

subtitle:{
fontSize:20,
marginTop:20
},

input:{
borderWidth:1,
padding:10,
marginBottom:10
},

noteItem:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginTop:15
}

});