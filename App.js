import React, { useMemo, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const INITIAL_CHATS = [
  { id: '1', name: 'BOGA Support', preview: 'Welcome to BOGA', time: 'Now', unread: 1, messages: [{ id: 'm1', text: 'Welcome to BOGA. This is a local demo chat.', mine: false }] },
  { id: '2', name: 'Family Group', preview: 'No messages yet', time: '', unread: 0, messages: [] },
  { id: '3', name: 'New friend', preview: 'Start a conversation', time: '', unread: 0, messages: [] }
];

export default function App() {
  const [phone, setPhone] = useState('');
  const [screen, setScreen] = useState('login');
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [activeId, setActiveId] = useState(null);
  const [draft, setDraft] = useState('');
  const activeChat = useMemo(() => chats.find(chat => chat.id === activeId), [chats, activeId]);

  const openChat = (id) => {
    setActiveId(id);
    setScreen('chat');
    setChats(current => current.map(chat => chat.id === id ? { ...chat, unread: 0 } : chat));
  };

  const sendMessage = () => {
    const text = draft.trim();
    if (!text || !activeId) return;
    const message = { id: String(Date.now()), text, mine: true };
    setChats(current => current.map(chat => chat.id === activeId
      ? { ...chat, preview: text, time: 'Now', messages: [...chat.messages, message] }
      : chat));
    setDraft('');
  };

  if (screen === 'login') {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar style="light" />
        <View style={styles.login}>
          <View style={styles.logoMark}><Text style={styles.logoMarkText}>B</Text></View>
          <Text style={styles.logo}>BOGA</Text>
          <Text style={styles.subtitle}>Simple conversations, together.</Text>
          <Text style={styles.label}>Phone number</Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter your phone number"
            placeholderTextColor="#8492A6"
            keyboardType="phone-pad"
            style={styles.input}
            accessibilityLabel="Phone number"
          />
          <TouchableOpacity
            style={[styles.primaryButton, !phone.trim() && styles.disabledButton]}
            disabled={!phone.trim()}
            onPress={() => setScreen('chats')}
            accessibilityRole="button"
          >
            <Text style={styles.primaryButtonText}>Continue</Text>
          </TouchableOpacity>
          <Text style={styles.demoNotice}>Preview mode · Sign-in is not connected yet</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (screen === 'chats') {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar style="light" />
        <View style={styles.header}>
          <View><Text style={styles.headerTitle}>BOGA</Text><Text style={styles.headerSub}>Chats</Text></View>
          <View style={styles.avatar}><Text style={styles.avatarText}>B</Text></View>
        </View>
        <View style={styles.searchWrap}>
          <TextInput placeholder="Search chats" placeholderTextColor="#8492A6" style={styles.search} />
        </View>
        <FlatList
          data={chats}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.chatList}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.chatRow} onPress={() => openChat(item.id)}>
              <View style={styles.chatAvatar}><Text style={styles.chatAvatarText}>{item.name.charAt(0)}</Text></View>
              <View style={styles.chatDetails}>
                <View style={styles.chatTopLine}><Text style={styles.chatName}>{item.name}</Text><Text style={styles.chatTime}>{item.time}</Text></View>
                <View style={styles.chatTopLine}><Text style={styles.chatPreview} numberOfLines={1}>{item.preview}</Text>{item.unread > 0 && <View style={styles.unread}><Text style={styles.unreadText}>{item.unread}</Text></View>}</View>
              </View>
            </TouchableOpacity>
          )}
        />
        <View style={styles.bottomNote}><Text style={styles.demoNotice}>Preview mode · Messages are stored only in this session</Text></View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <KeyboardAvoidingView style={styles.chatScreen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => { setScreen('chats'); setActiveId(null); }} style={styles.backButton}><Text style={styles.backText}>‹</Text></TouchableOpacity>
          <View style={styles.chatHeaderAvatar}><Text style={styles.chatAvatarText}>{activeChat?.name?.charAt(0) || 'B'}</Text></View>
          <View style={styles.chatHeaderText}><Text style={styles.headerTitle}>{activeChat?.name || 'Chat'}</Text><Text style={styles.headerSub}>BOGA preview</Text></View>
        </View>
        <FlatList
          data={activeChat?.messages || []}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.messages}
          ListEmptyComponent={<Text style={styles.emptyText}>Say hello to start this demo conversation.</Text>}
          renderItem={({ item }) => (
            <View style={[styles.bubble, item.mine ? styles.myBubble : styles.theirBubble]}>
              <Text style={styles.messageText}>{item.text}</Text>
            </View>
          )}
        />
        <View style={styles.composer}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Write a message"
            placeholderTextColor="#8492A6"
            style={styles.composerInput}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage} accessibilityRole="button">
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.demoNotice}>Demo only · No messages are sent to other people</Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#07111F' },
  login: { flex: 1, justifyContent: 'center', padding: 25 },
  logoMark: { alignSelf: 'center', width: 66, height: 66, borderRadius: 22, backgroundColor: '#087DCE', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  logoMarkText: { color: '#FFFFFF', fontSize: 38, fontWeight: '800' },
  logo: { color: '#35B8FF', fontSize: 38, fontWeight: '800', letterSpacing: 5, textAlign: 'center' },
  subtitle: { color: '#B7C5D8', fontSize: 15, textAlign: 'center', marginTop: 8, marginBottom: 48 },
  label: { color: '#EAF2FF', fontSize: 14, marginBottom: 9 },
  input: { width: '100%', backgroundColor: '#14243A', color: '#FFFFFF', padding: 16, borderRadius: 12, marginBottom: 16, fontSize: 16 },
  primaryButton: { width: '100%', backgroundColor: '#087DCE', padding: 16, borderRadius: 12, alignItems: 'center', minHeight: 52, justifyContent: 'center' },
  disabledButton: { opacity: 0.45 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  demoNotice: { color: '#8492A6', fontSize: 11, textAlign: 'center', marginTop: 18 },
  header: { minHeight: 76, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1B2D43' },
  headerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  headerSub: { color: '#8492A6', fontSize: 12, marginTop: 2 },
  avatar: { marginLeft: 'auto', width: 42, height: 42, borderRadius: 21, backgroundColor: '#087DCE', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFFFFF', fontWeight: '800', fontSize: 18 },
  searchWrap: { padding: 14 },
  search: { backgroundColor: '#14243A', borderRadius: 12, paddingHorizontal: 15, paddingVertical: 12, color: '#FFFFFF', fontSize: 15 },
  chatList: { paddingHorizontal: 14 },
  chatRow: { minHeight: 78, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#17283D' },
  chatAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#1D4263', alignItems: 'center', justifyContent: 'center', marginRight: 13 },
  chatAvatarText: { color: '#DFF3FF', fontSize: 18, fontWeight: '700' },
  chatDetails: { flex: 1 },
  chatTopLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  chatName: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  chatTime: { color: '#8492A6', fontSize: 11 },
  chatPreview: { color: '#9DAFC4', fontSize: 13, flex: 1, marginRight: 8 },
  unread: { minWidth: 19, height: 19, borderRadius: 10, backgroundColor: '#087DCE', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 },
  unreadText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  bottomNote: { paddingBottom: 14 },
  chatScreen: { flex: 1 },
  backButton: { width: 34, height: 44, justifyContent: 'center' },
  backText: { color: '#FFFFFF', fontSize: 34 },
  chatHeaderAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#1D4263', alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  chatHeaderText: { flex: 1 },
  messages: { padding: 16, flexGrow: 1, justifyContent: 'flex-end' },
  emptyText: { color: '#8492A6', textAlign: 'center', marginBottom: 24 },
  bubble: { maxWidth: '82%', borderRadius: 16, padding: 12, marginVertical: 5 },
  myBubble: { alignSelf: 'flex-end', backgroundColor: '#087DCE', borderBottomRightRadius: 5 },
  theirBubble: { alignSelf: 'flex-start', backgroundColor: '#1B2D43', borderBottomLeftRadius: 5 },
  messageText: { color: '#FFFFFF', fontSize: 15, lineHeight: 21 },
  composer: { flexDirection: 'row', alignItems: 'flex-end', padding: 12, borderTopWidth: 1, borderTopColor: '#1B2D43', gap: 8 },
  composerInput: { flex: 1, minHeight: 46, maxHeight: 110, backgroundColor: '#14243A', borderRadius: 13, color: '#FFFFFF', paddingHorizontal: 14, paddingVertical: 11, fontSize: 15 },
  sendButton: { minHeight: 46, paddingHorizontal: 18, borderRadius: 13, backgroundColor: '#087DCE', alignItems: 'center', justifyContent: 'center' },
  sendText: { color: '#FFFFFF', fontWeight: '700' }
});
