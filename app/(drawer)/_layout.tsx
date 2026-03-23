import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <Drawer screenOptions={{
      drawerActiveBackgroundColor: "blue",
      drawerActiveTintColor: 'pink'}}>

      <Drawer.Screen name="home"
        options={{title:'Home',
          drawerLabel: 'Início'
        }}/>
      <Drawer.Screen name="sobre"        
          options={{title:'Sobre a empresa',
          drawerLabel: 'Sobre Nós'
        }}/>
    </Drawer>
  )
  ;
}
