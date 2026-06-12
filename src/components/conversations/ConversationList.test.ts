
import { describe, it, expect } from 'vitest';
import { getFilteredConversations } from './ConversationList';
import { Conversation, Contact } from '@/types';

const mockContact: Contact = {
  id: '1',
  name: 'John Doe',
  avatar: '',
  platforms: ['instagram'],
  lastInteraction: new Date(),
};

const mockConversations: Conversation[] = [
  {
    id: '1',
    contact: { ...mockContact, name: 'Alice Smith' },
    messages: [{ id: 'm1', content: 'Hello there', timestamp: new Date(2023, 0, 1), source: 'instagram', senderId: '1', senderName: 'Alice', isInbound: true, read: true }],
    lastActivity: new Date(2023, 0, 1),
    platform: 'instagram',
    unreadCount: 0,
  },
  {
    id: '2',
    contact: { ...mockContact, name: 'Bob Jones' },
    messages: [{ id: 'm2', content: 'Buy something', timestamp: new Date(2023, 0, 2), source: 'facebook', senderId: '2', senderName: 'Bob', isInbound: true, read: true }],
    lastActivity: new Date(2023, 0, 2),
    platform: 'facebook',
    unreadCount: 0,
  },
  {
    id: '3',
    contact: { ...mockContact, name: 'Charlie Brown' },
    messages: [{ id: 'm3', content: 'Check this out', timestamp: new Date(2023, 0, 3), source: 'whatsapp', senderId: '3', senderName: 'Charlie', isInbound: true, read: true }],
    lastActivity: new Date(2023, 0, 3),
    platform: 'whatsapp',
    unreadCount: 0,
  }
];

describe('getFilteredConversations', () => {
  it('should return all conversations when search term is empty and filter is "all"', () => {
    const result = getFilteredConversations(mockConversations, '', 'all');
    expect(result).toHaveLength(3);
  });

  it('should filter by platform', () => {
    const result = getFilteredConversations(mockConversations, '', 'instagram');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('should filter by contact name', () => {
    const result = getFilteredConversations(mockConversations, 'bob', 'all');
    expect(result).toHaveLength(1);
    expect(result[0].contact.name).toBe('Bob Jones');
  });

  it('should filter by message content', () => {
    const result = getFilteredConversations(mockConversations, 'hello', 'all');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('should sort by last activity descending', () => {
    const result = getFilteredConversations(mockConversations, '', 'all');
    expect(result[0].id).toBe('3');
    expect(result[1].id).toBe('2');
    expect(result[2].id).toBe('1');
  });

  it('should return empty array when no matches found', () => {
    const result = getFilteredConversations(mockConversations, 'nonexistent', 'all');
    expect(result).toHaveLength(0);
  });
});
