import {Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Animation from "../components/Animation";

export default function SplashScreen(){
    return(
    
        <SafeAreaProvider style={{flex:1}}>
        <SafeAreaView style={{flex:1}}>
        <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
            <Animation/>
        </View>
        </SafeAreaView>
        </SafeAreaProvider>
      
    )
}