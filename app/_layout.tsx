import { Tabs } from 'expo-router';
import Entypo from '@expo/vector-icons/Entypo';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Layout(){
    return(
        <Tabs 
        screenOptions={{
            tabBarActiveBackgroundColor: 'blue',
            tabBarInactiveBackgroundColor: 'yellow',
            tabBarActiveTintColor: 'white',
            tabBarInactiveTintColor: 'black'}}>
            <Tabs.Screen name='index'
                options={{title:'Home',
                    tabBarIcon:({color})=><Entypo name="home" size={24} color={color} />
                }}
            />
            <Tabs.Screen name='cadastro'
                options={{title:'Cadastro',
                    tabBarIcon:({color})=><Ionicons name="person-add" size={24} color={color} />
                }}
            />
        </Tabs>
    )
}