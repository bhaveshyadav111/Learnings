import AsyncStorage from '@react-native-async-storage/async-storage';

export type Meals = {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    createdAt: string;
}
// export const getItem=():Promise<>=>{

// }