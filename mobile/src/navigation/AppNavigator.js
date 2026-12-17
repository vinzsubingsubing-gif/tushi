import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import SubjectsListScreen from '../screens/SubjectsListScreen';
import SubjectDetailScreen from '../screens/SubjectDetailScreen';
import SubjectFormScreen from '../screens/SubjectFormScreen';
import ProfileScreen from '../screens/ProfileScreen';

const AuthStack = createNativeStackNavigator();
const SubjectsStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function SubjectsStackNavigator() {
  return (
    <SubjectsStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#4f46e5' },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <SubjectsStack.Screen
        name="SubjectsList"
        component={SubjectsListScreen}
        options={{ title: 'StudentSync' }}
      />
      <SubjectsStack.Screen
        name="SubjectDetail"
        component={SubjectDetailScreen}
        options={{ title: 'Subject Details' }}
      />
      <SubjectsStack.Screen
        name="SubjectForm"
        component={SubjectFormScreen}
        options={({ route }) => ({
          title: route.params?.mode === 'edit' ? 'Edit Subject' : 'Add Subject',
        })}
      />
    </SubjectsStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#4f46e5',
        tabBarInactiveTintColor: '#6b7280',
        tabBarIcon: ({ color, size }) => {
          const iconName = route.name === 'SubjectsTab' ? 'book' : 'person-circle';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="SubjectsTab"
        component={SubjectsStackNavigator}
        options={{ title: 'Subjects', headerShown: false }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          headerStyle: { backgroundColor: '#4f46e5' },
          headerTintColor: '#ffffff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { user, initializing } = useAuth();

  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#eef2ff' }}>
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? (
        <MainTabs />
      ) : (
        <AuthStack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#4f46e5' },
            headerTintColor: '#ffffff',
          }}
        >
          <AuthStack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <AuthStack.Screen name="Register" component={RegisterScreen} options={{ title: 'Register' }} />
        </AuthStack.Navigator>
      )}
    </NavigationContainer>
  );
}
