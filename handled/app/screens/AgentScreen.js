import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { chatMessages } from '../data/mockData';

export default function AgentScreen() {
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  function sendMessage() {
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), role: 'user', text },
    ]);
    setInput('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View>
          <Text style={styles.title}>Admin agent</Text>
          <View style={styles.statusRow}>
            <View style={styles.activeDot} />
            <Text style={styles.statusText}>Active</Text>
          </View>
        </View>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        style={styles.messages}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.bubbleWrap,
              msg.role === 'user' ? styles.bubbleWrapRight : styles.bubbleWrapLeft,
            ]}
          >
            <View
              style={[
                styles.bubble,
                msg.role === 'user' ? styles.bubbleUser : styles.bubbleAgent,
              ]}
            >
              <Text
                style={[
                  styles.bubbleText,
                  msg.role === 'user' ? styles.bubbleTextUser : styles.bubbleTextAgent,
                ]}
              >
                {msg.text}
              </Text>
            </View>
          </View>
        ))}

        {/* CTA buttons after last agent message */}
        <View style={styles.ctaRow}>
          <TouchableOpacity style={styles.ctaPrimary}>
            <Text style={styles.ctaPrimaryText}>Send now</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.ctaSecondary}>
            <Text style={styles.ctaSecondaryText}>Edit first</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Input bar */}
      <View style={[styles.inputBar, { paddingBottom: insets.bottom + 8 }]}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Message agent..."
          placeholderTextColor="#9B9B96"
          multiline
          returnKeyType="send"
          onSubmitEditing={sendMessage}
        />
        <TouchableOpacity
          style={[styles.sendButton, input.trim() ? styles.sendButtonActive : null]}
          onPress={sendMessage}
        >
          <Feather name="send" size={16} color={input.trim() ? '#FFFFFF' : '#9B9B96'} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A18',
    marginBottom: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#1D9E75',
    marginRight: 5,
  },
  statusText: {
    fontSize: 13,
    color: '#1D9E75',
    fontWeight: '500',
  },
  messages: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    gap: 10,
  },
  bubbleWrap: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  bubbleWrapLeft: {
    justifyContent: 'flex-start',
  },
  bubbleWrapRight: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '78%',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bubbleAgent: {
    backgroundColor: '#F6F5F0',
    borderBottomLeftRadius: 4,
  },
  bubbleUser: {
    backgroundColor: '#1A1A18',
    borderBottomRightRadius: 4,
  },
  bubbleText: {
    fontSize: 14,
    lineHeight: 20,
  },
  bubbleTextAgent: {
    color: '#1A1A18',
  },
  bubbleTextUser: {
    color: '#FFFFFF',
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
    paddingLeft: 4,
  },
  ctaPrimary: {
    backgroundColor: '#1A1A18',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  ctaPrimaryText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  ctaSecondary: {
    backgroundColor: '#F6F5F0',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  ctaSecondaryText: {
    color: '#1A1A18',
    fontSize: 13,
    fontWeight: '600',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.08)',
    backgroundColor: '#FFFFFF',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#F6F5F0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1A1A18',
    maxHeight: 100,
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F6F5F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonActive: {
    backgroundColor: '#1A1A18',
  },
});
