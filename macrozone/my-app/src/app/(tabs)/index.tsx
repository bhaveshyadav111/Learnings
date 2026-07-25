import { Text, View, StyleSheet, ScrollView } from "react-native";
import { colors, globalStyles } from "@/styles/global";
import HomeHeader from "@/components/HomeHeader";
import MacroGrid from "@/components/macro-grid";
import RecentMeals from "@/components/RecentMeals";
import MealItem from "@/components/meal-item";
import MealsScreen from "./meals";
import { Link } from "expo-router";

export default function Index() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Macrozone</Text>
      <HomeHeader/>
      <MacroGrid/>
      <RecentMeals/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  date: {
    fontSize: 14,
    color: '#a0a0b0',
    marginTop: 4,
    marginBottom: 30,
  },
});
