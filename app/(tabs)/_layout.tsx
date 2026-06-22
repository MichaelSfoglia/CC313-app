import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

export default function TabLayout(){
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#784C00',
                headerStyle: {
                    backgroundColor :'#c29032',
                },
                headerShadowVisible: false,
                headerTintColor: '#784C00',
                tabBarStyle: {
                    backgroundColor: '#c29032'
                }
            }}
        >
            <Tabs.Screen 
                name="Home" 
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />
                    ),
                }} 
            />
            <Tabs.Screen 
                name="About" 
                options={{
                    title: 'About',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'information-circle' : 'information-circle-outline'} color={color} size={24} />
                    ),
                }} 
            />
        </Tabs>
    );
}