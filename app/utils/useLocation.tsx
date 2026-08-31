import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

export default function useLocation() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [address, setAddress] = useState<Location.LocationGeocodedAddress[] | null>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const getLocation = async () => {
    try {
        let {status} = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        Alert.alert('Permission to access location was denied');
        return;
        }
    }catch (error) {
        setErrorMsg('Error requesting location permission');
        Alert.alert('Error requesting location permission');
        return;
    }
    try {
        let location = await Location.getCurrentPositionAsync({});
        setLocation(location);
        console.log('Location: ', location.coords.latitude, location.coords.longitude);
        let response = await Location.reverseGeocodeAsync({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude
        });
        setAddress(response);
        console.log('Address: ', response);
    } catch (error) {
        setErrorMsg('Error getting location');
        Alert.alert('Error getting location');
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  return { location, address, errorMsg }
};

