export interface Profile {
  id: string
  username: string
  email?: string
  uid?: string
  bio: string | null
  avatar: string | null
}

export interface Message {
  id: string
  token?: string
  receiver_id?: string
  receiver_username?: string
  recipient?: string
  message: string
  vibe: string
  is_public: boolean
  is_read: boolean
  reactions: number | null
  created_at?: string
}

export interface UserSearchResult {
  username: string
}

export interface AppNotification {
  id: string
  type: 'new_letter' | 'system'
  title: string
  body: string
  href: string
  read_at: string | null
  created_at: string
}
