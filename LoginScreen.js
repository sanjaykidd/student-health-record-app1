import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Activity } from 'lucide-react-native';
import { Colors } from '../theme';

export default function LoginScreen() {
    const [role, setRole] = useState('Student');

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.brandContainer}>
                    <View style={styles.brandIcon}><Activity color="white" size={32} /></View>
                    <Text style={styles.brandName}>HealthTrack</Text>
                </View>

                <View style={styles.loginBox}>
                    <Text style={styles.title}>Login to HealthTrack</Text>
                    <Text style={styles.subtitle}>Enter your credentials to access your dashboard</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Username</Text>
                        <TextInput style={styles.input} placeholder="Enter your username" placeholderTextColor="#A0AEC0" />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Password</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your password"
                            placeholderTextColor="#A0AEC0"
                            secureTextEntry
                        />
                    </View>

                    <Text style={styles.label}>Select Role</Text>
                    <View style={styles.roleContainer}>
                        {['Admin', 'Medical Staff', 'Student'].map((r) => (
                            <TouchableOpacity
                                key={r}
                                onPress={() => setRole(r)}
                                style={[styles.radioRow, role === r && styles.radioRowActive]}
                            >
                                <View style={[styles.radio, role === r && styles.radioActive]}>
                                    {role === r && <View style={styles.radioInner} />}
                                </View>
                                <Text style={[styles.roleText, role === r && styles.roleTextActive]}>{r}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <TouchableOpacity style={styles.loginBtn}>
                        <Text style={styles.loginBtnText}>Login</Text>
                    </TouchableOpacity>

                    <View style={styles.demoBox}>
                        <Text style={styles.demoTitle}>Demo Credentials:</Text>
                        <Text style={styles.demoText}>Admin: admin / admin123</Text>
                        <Text style={styles.demoText}>Student: student / student123</Text>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F0F4FF' },
    scrollContent: { padding: 20, justifyContent: 'center', flexGrow: 1 },
    brandContainer: { alignItems: 'center', marginBottom: 30 },
    brandIcon: { backgroundColor: Colors.primary, padding: 12, borderRadius: 16, marginBottom: 10 },
    brandName: { fontSize: 24, fontWeight: 'bold', color: Colors.dark },
    loginBox: { backgroundColor: 'white', padding: 25, borderRadius: 24, elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 15 },
    title: { fontSize: 22, fontWeight: '800', textAlign: 'center', color: Colors.dark },
    subtitle: { fontSize: 13, color: Colors.textGray, textAlign: 'center', marginBottom: 25, marginTop: 5 },
    inputGroup: { marginBottom: 18 },
    label: { fontSize: 14, fontWeight: '700', marginBottom: 8, color: Colors.dark },
    input: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 14, fontSize: 15, color: Colors.dark },
    roleContainer: { marginBottom: 20 },
    radioRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: 'transparent' },
    radioRowActive: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
    radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#CBD5E0', marginRight: 12, justifyContent: 'center', alignItems: 'center' },
    radioActive: { borderColor: Colors.primary },
    radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
    roleText: { color: Colors.textGray, fontSize: 15, fontWeight: '500' },
    roleTextActive: { color: Colors.primary, fontWeight: '700' },
    loginBtn: { backgroundColor: Colors.dark, padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 10, elevation: 2 },
    loginBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
    demoBox: { marginTop: 25, padding: 15, backgroundColor: '#EDF2F7', borderRadius: 12 },
    demoTitle: { fontWeight: 'bold', fontSize: 12, color: Colors.dark, marginBottom: 5 },
    demoText: { fontSize: 11, color: Colors.textGray }
});
