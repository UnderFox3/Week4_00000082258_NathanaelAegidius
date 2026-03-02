import { ScrollView } from 'react-native';
import { Card, Avatar, Button } from 'react-native-paper';
import userData from "../data.json";
import { User } from './types';

interface HomeScreenProps {
    disabled?: boolean;
}

export default function HomeScreen({ disabled = false }: HomeScreenProps) {
    const users: User[] = userData;

    return(
        <ScrollView style={{ padding: 20 }}>
            {users.map((user, index) => (
                <Card key={index} style={{ marginBottom: 10 }}>
                    <Card.Title title={user.name} subtitle={user.email}
                    left={(props) => (
                        <Avatar.Image {...props} size={48} source={{ uri: user.photo_url }} />
                    )} />
                    <Card.Actions>
                        <Button mode='contained' disabled={disabled} onPress={() => console.log(`Viewing ${user.name}`)}>
                            View Profile
                        </Button>
                    </Card.Actions>
                </Card>
            ))}
        </ScrollView>
    );
}