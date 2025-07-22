import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { View, Image, TouchableOpacity, TouchableHighlight } from 'react-native'
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons'


import Home from '../pages/home/Home';
import Plantas from '../pages/plantas/Plantas';
import Hortoterapia from '../pages/hortoterapia/Hortoterapia';
import Sustentabilidade from '../pages/sustentabilidade/Sustentabilidade';


import ThemeProvider from "../contexts/ThemeContext";
import TabBarBackground from "../../assets/svg/TabBarBackground";

const Tab = createBottomTabNavigator();

const CustomTabBarButton = ({ children, onPress }: any) => (

    <TouchableOpacity
        style={{
           top: -20,
           justifyContent: 'center',
           alignItems: 'center',

        }}
        onPress={onPress} 
        activeOpacity={0.8}
    >
        <View style={{
            width: 50,
            height: 50,
            borderRadius: 50,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#254D33',
        }}>
            {children}
        </View>
    </TouchableOpacity>
   
)

export default function Routes() {
    return(
        <ThemeProvider>
            <Tab.Navigator 
                screenOptions={{
                    headerShown: false,
                    tabBarShowLabel: false,   
                    tabBarStyle: {
                        position: 'absolute',         
                        height: 60,              
                        bottom: 35,
                        backgroundColor: '#000',
                        elevation: 0,
                        paddingTop: 10,
                        borderTopWidth: 0,
                        paddingHorizontal: 10,

                    },   
                    tabBarBackground: () => (
                        <View style={{alignItems: 'center', width: '100%'}}>
                            <TabBarBackground/>
                        </View>
                        
                    )
                }}
            >
                <Tab.Screen 
                    name="Home" 
                    component={Home} 
                    options={{
                        tabBarIcon: ({ focused }) => (
                            <View style={{
                                backgroundColor: focused ? '#254D33' : "transparent",
                                height: 40, 
                                width: 40, 
                                borderRadius: 60,                               
                                justifyContent: 'center', 
                                alignItems: 'center', 
                                shadowColor: focused ? '#000' : 'transparent',
                                shadowOffset: { width: 0, height: 8 },
                                shadowOpacity: focused ? 0.3 : 0,
                                shadowRadius: focused ? 5 : 0,
                                elevation: focused ? 5 : 0, 
                            }}>
                                <MaterialIcons name='home' size={25} color='#fff' />
                            </View>
                        )
                    }}
                />

                <Tab.Screen 
                    name="Plantas" 
                    component={Plantas} 
                    options={{
                        tabBarIcon: ({ focused }) => (
                            <View style={{
                                backgroundColor: focused ? '#254D33' : "transparent",
                                height: 40, 
                                width: 40, 
                                borderRadius: 60,                               
                                justifyContent: 'center', 
                                alignItems: 'center', 
                                shadowColor: focused ? '#000' : 'transparent',
                                shadowOffset: { width: 0, height: 8 },
                                shadowOpacity: focused ? 0.3 : 0,
                                shadowRadius: focused ? 5 : 0,
                                elevation: focused ? 5 : 0, 
                            }}>
                                <Image source={require("../../assets/icons/plant-icon.png")} width={27} height={23} resizeMode="contain"/>
                            </View>
                        ),
                    }}    
                />
                
                <Tab.Screen 
                    name="PlaTesntas" 
                    component={() => null}
                    options={{
                        tabBarIcon: ({ focused }) => ( 
                            <FontAwesome5 name='plus' size={25} color='#fff'/>
                        ),
                        tabBarButton: (props) => (
                            <CustomTabBarButton {...props} onPress={() => console.log("i")} />
                        )
                    }}    
                />
                

                <Tab.Screen 
                    name="Hortoterapia" 
                    component={Hortoterapia} 
                    options={{
                        tabBarIcon: ({ focused }) => (
                            <View style={{
                                backgroundColor: focused ? '#254D33' : "transparent",
                                height: 40, 
                                width: 40, 
                                borderRadius: 60,                               
                                justifyContent: 'center', 
                                alignItems: 'center', 
                                shadowColor: focused ? '#000' : 'transparent',
                                shadowOffset: { width: 0, height: 8 },
                                shadowOpacity: focused ? 0.3 : 0,
                                shadowRadius: focused ? 5 : 0,
                                elevation: focused ? 5 : 0, 
                            }}>
                                <FontAwesome5 name='hand-holding-heart' size={20} color='#fff' />
                            </View>
                        )
                    }}        
                />

                <Tab.Screen 
                    name="Sustentabilidade" 
                    component={Sustentabilidade} 
                    options={{
                        tabBarIcon: ({ focused }) => (
                            <View style={{
                                backgroundColor: focused ? '#254D33' : "transparent",
                                height: 40, 
                                width: 40, 
                                borderRadius: 60,                               
                                justifyContent: 'center', 
                                alignItems: 'center', 
                                shadowColor: focused ? '#000' : 'transparent',
                                shadowOffset: { width: 0, height: 8 },
                                shadowOpacity: focused ? 0.3 : 0,
                                shadowRadius: focused ? 5 : 0,
                                elevation: focused ? 5 : 0, 
                            }}>
                                <FontAwesome5 name='recycle' size={20} color='#fff' />
                            </View>
                        )
                    }}        
                />
            </Tab.Navigator>
        </ThemeProvider>
       
    )
}