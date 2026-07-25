import { ScrollView ,Text} from "react-native";
import { globalStyles } from "@/styles/global";
import { Link } from "expo-router";
import { StyleSheet } from "react-native";

export default function MealsScreen(){
    return (
        <ScrollView style={globalStyles.container}>
            <Text style={[globalStyles.title,{marginBottom : 20}]}> All meals </Text>
        </ScrollView>
    );
} 