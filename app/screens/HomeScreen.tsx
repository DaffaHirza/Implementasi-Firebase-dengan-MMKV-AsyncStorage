// HomeScreen.tsx
import { signOut } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { auth, db } from '../../src/firebase/FirebaseConfig';
import { clearUserData, getUserData } from '../../src/storage/MMKVStorage';

interface Mahasiswa {
    id: string;
    nim: string;
    nama: string;
    email: string;
    Prodi: string;
    semester: number;
}

const HomeScreen = ({ navigation }: any) => {
    const [mahasiswa, setMahasiswa] = useState<Mahasiswa[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [userEmail, setUserEmail] = useState('');

    useEffect(() => {
        const userData = getUserData();
        setUserEmail(userData?.email || '');
        fetchMahasiswa();
    }, []);

    const fetchMahasiswa = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, 'mahasiswa'));
            const data: Mahasiswa[] = [];

            querySnapshot.forEach((doc) => {
                data.push({
                    id: doc.id,
                    ...doc.data(),
                } as Mahasiswa);
            });

            setMahasiswa(data);
        } catch (error) {
            console.error('Error fetching mahasiswa:', error);
            Alert.alert('Error', 'Gagal mengambil data mahasiswa');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        fetchMahasiswa();
    };

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Apakah Anda yakin ingin keluar?',
            [
                {
                    text: 'Batal',
                    style: 'cancel',
                },
                {
                    text: 'Ya',
                    onPress: async () => {
                        try {
                            // 1. Clear storage dulu
                            clearUserData();

                            // 2. Sign out dari Firebase
                            await signOut(auth);

                            // 3. Force navigation dengan delay kecil
                            setTimeout(() => {
                                navigation.reset({
                                    index: 0,
                                    routes: [{ name: 'Login' }],
                                });
                            }, 100);
                        } catch (error) {
                            console.error('Logout error:', error);
                            Alert.alert('Error', 'Gagal logout');
                        }
                    },
                },
            ]
        );
    };

    const renderItem = ({ item }: { item: Mahasiswa }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.nim}>{item.nim}</Text>
                <Text style={styles.semester}>Semester {item.semester}</Text>
            </View>
            <Text style={styles.nama}>{item.nama}</Text>
            <Text style={styles.jurusan}>{item.Prodi}</Text>
            <Text style={styles.email}>{item.email}</Text>
        </View>
    );

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={styles.loadingText}>Memuat data...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Data Mahasiswa</Text>
                    <Text style={styles.headerSubtitle}>{userEmail}</Text>
                </View>
                <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={mahasiswa}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Tidak ada data mahasiswa</Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',

    },
    centerContainer: {
        width: '100%',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#666',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        paddingTop: 50,
    },
    headerTitle: {
        paddingRight: 10,
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    logoutButton: {
        backgroundColor: '#FF3B30',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    logoutText: {
        color: '#fff',
        fontWeight: '600',
    },
    listContainer: {
        width: '100%',
        flex: 1,
        paddingHorizontal: 15,
        padding: 15,
        flexDirection: 'row',
    },
    card: {
        alignSelf: 'stretch',
        width: '100%',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    nim: {
        paddingRight: 30,
        fontSize: 14,
        fontWeight: '600',
        color: '#007AFF',
    },
    semester: {
        fontSize: 12,
        color: '#666',
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    nama: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    jurusan: {
        fontSize: 14,
        color: '#666',
    },
    email: {
        fontSize: 14,
        color: '#666',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
    },
});

export default HomeScreen;