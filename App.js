import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Home, User, Info, Mail } from 'lucide-react-native';

import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import AboutScreen from './src/screens/AboutScreen';
import ContactScreen from './src/screens/ContactScreen';
import { Colors } from './src/theme';

const Tab = createBottomTabNavigator();

export default function App() {
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <StatusBar style="auto" />
                <Tab.Navigator
                    screenOptions={({ route }) => ({
                        tabBarIcon: ({ color, size, focused }) => {
                            if (route.name === 'Home') return <Home color={color} size={focused ? 24 : 20} />;
                            if (route.name === 'Login') return <User color={color} size={focused ? 24 : 20} />;
                            if (route.name === 'About') return <Info color={color} size={focused ? 24 : 20} />;
                            if (route.name === 'Contact') return <Mail color={color} size={focused ? 24 : 20} />;
                        },
                        tabBarActiveTintColor: Colors.primary,
                        tabBarInactiveTintColor: '#94A3B8',
                        tabBarStyle: {
                            height: 65,
                            paddingBottom: 10,
                            paddingTop: 5,
                            backgroundColor: Colors.white,
                            borderTopWidth: 1,
                            borderTopColor: '#F1F5F9',
                            elevation: 0,
                        },
                        tabBarLabelStyle: {
                            fontSize: 11,
                            fontWeight: '600',
                        },
                        headerStyle: {
                            backgroundColor: Colors.white,
                            elevation: 0,
                            shadowOpacity: 0,
                            borderBottomWidth: 1,
                            borderBottomColor: '#F1F5F9',
                        },
                        headerTitleStyle: {
                            fontWeight: '800',
                            color: Colors.dark,
                            fontSize: 18,
                        },
                        headerTitleAlign: 'center',
                    })}
                >
                    <Tab.Screen
                        name="Home"
                        component={HomeScreen}
                        options={{ title: 'HealthTrack' }}
                    />
                    <Tab.Screen
                        name="Login"
                        component={LoginScreen}
                        options={{ title: 'Account Access' }}
                    />
                    <Tab.Screen
                        name="About"
                        component={AboutScreen}
                        options={{ title: 'Our Story' }}
                    />
                    <Tab.Screen
                        name="Contact"
                        component={ContactScreen}
                        options={{ title: 'Contact Us' }}
                    />
                </Tab.Navigator>
            </NavigationContainer>
        </SafeAreaProvider>
    );
}
