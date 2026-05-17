import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesome5 } from '@expo/vector-icons';
import { useContext } from 'react';

import { AuthContext } from '../AuthContext';

import ServicesScreen from './ServicesScreen';
import AddServicesScreen from './AddServicesScreen';
import ShortlistScreen from './ShortlistScreen';
import ProfileScreen from './Profile';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const { user } = useContext(AuthContext);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: 'midnightblue',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          height: 65,
          paddingBottom: 10,
          backgroundColor: '#fff',
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      }}
    >
      {/* Common for both users */}
      <Tab.Screen
        name="Home"
        component={ServicesScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="home" size={20} color={color} />
          ),
          tabBarLabel: 'Services',
        }}
      />

      {/* Only Community Member */}
      {user?.username === 'user1' && (
        <Tab.Screen
          name="Shortlist"
          component={ShortlistScreen}
          options={{
            tabBarIcon: ({ color }) => (
              <FontAwesome5 name="star" size={20} color={color} />
            ),
            tabBarLabel: 'Trusted',
          }}
        />
      )}

      {/* Only Service Provider */}
      {user?.username === 'provider' && (
        <Tab.Screen
          name="Add"
          component={AddServicesScreen}
          options={{
            tabBarIcon: ({ color }) => (
              <FontAwesome5 name="plus-circle" size={20} color={color} />
            ),
            tabBarLabel: 'Add Service',
          }}
        />
      )}

      {/* Common for both */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="user" size={20} color={color} />
          ),
          tabBarLabel: 'Profile',
          unmountOnBlur: true,
        }}
      />
    </Tab.Navigator>
  );
}
