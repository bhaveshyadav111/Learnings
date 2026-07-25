import { View,StyleSheet,Text } from "react-native";

import MealItem from "./meal-item";
import { globalStyles } from "@/styles/global";

export default function RecentMeals(){
    return(
        <View style={{margin : 30}}>
            <Text style={globalStyles.sectionTitle}>Recent Meals</Text>
            <MealItem calories = {35} name = "Peanut" carbs={34} protein={99} fat={12} />
            <MealItem calories = {45} name = "ButterMilk" carbs={2} protein={22} fat={47} />
            <MealItem calories = {136} name = "Lobsters" carbs={78} protein={66} fat={4} />
        </View>
    )
}