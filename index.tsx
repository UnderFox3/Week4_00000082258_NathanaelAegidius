import { ScrollView, View, Text, Image } from 'react-native';
import { Stack } from 'expo-router';
import { Card, Avatar, Button } from 'react-native-paper';
import userData from "../data.json";

export default function HomeScreen() {
    return (
        <>
            <Stack.Screen options={{ title: "User List" }} />

            <ScrollView style={{ padding: 20 }}>
                {userData.map((users, index) => (
                    <Card style={{ marginBottom: 10 }} key={index}>
                        <Card.Title
                            title={users.name}
                            subtitle={users.email}
                            left={(props) => (
                                <Avatar.Image
                                    {...props}
                                    size={48}
                                    source={{ uri: users.photo_url }}
                                />
                            )}
                        />
                        <Card.Actions>
                            <Button
                                mode='contained'
                                onPress={() => console.log(`Viewing ${users.name}`)}
                            >View Profile</Button>
                        </Card.Actions>
                    </Card>
                ))}
            </ScrollView>
        </>
    );
}