import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NewsListScreen from '../screens/NewsListScreen';
import NewsDetailScreen from '../screens/NewsDetailScreen';

const Stack = createNativeStackNavigator();

export default function NewsTabs() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="NewsList" component={NewsListScreen} options={{ title: "Latest News" }} />
            <Stack.Screen name="NewsDetail" component={NewsDetailScreen} options={{ title: "News Detail" }} />
        </Stack.Navigator>
    );
}
