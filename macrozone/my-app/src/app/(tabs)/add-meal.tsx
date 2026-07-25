import { Text,ScrollView,View, TextInput,StyleSheet, TouchableOpacity } from "react-native";
import { colors,globalStyles } from "@/styles/global";
import { useState } from "react";

export default function addMeal(){

    const [name,setName] = useState('');
    const [calories,setCalories] = useState('');
    const [protein,setProtein] = useState('');
    const [carbs,setCarbs] = useState('');
    const [fat,setFat] = useState('');

    const handleTrigger=()=> {
        console.log({name,calories,protein,carbs,fat});
    }

    return(
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}> Add meals</Text>
            <TextInput
                style={styles.input}
                placeholder='Meal name'
                placeholderTextColor={colors.textSecondary}
                value={name}
                onChangeText={setName}
            />

            <TextInput
                style={styles.input}
                placeholder='Calories {cal}'
                placeholderTextColor={colors.textSecondary}
                keyboardType='numeric'
                value={calories}
                onChangeText={setCalories}
            />

            <View style={styles.row}>
                <TextInput 
                    style = {[styles.input , styles.rowInput]}
                    placeholder="Protein {P}"
                    placeholderTextColor={colors.textSecondary}
                    keyboardType="numeric"
                    value={protein}
                    onChangeText={setProtein}
                />

                <TextInput
                    style = {[styles.input,styles.rowInput]}
                    placeholder="carbs {C}"
                    placeholderTextColor={colors.textSecondary}
                    keyboardType="numeric"
                    value={carbs}
                    onChangeText={setCarbs}
                />

                <TextInput
                    style = {[styles.input,styles.rowInput]}
                    placeholder="fat {F}"
                    placeholderTextColor={colors.textSecondary}
                    keyboardType="numeric"
                    value={fat}
                    onChangeText={setFat}
                />
            </View>

            <TouchableOpacity 
                style={styles.button}
                onPress={handleTrigger}
            >
                <Text style={styles.buttonText}>Done !</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surface,
    color: colors.text,
    padding: 16,
    borderRadius: 10,
    fontSize: 16,
    marginTop: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  rowInput: {
    flex: 1,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: 'bold',
  },
});