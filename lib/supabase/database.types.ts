export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string
          country: string | null
          user_type: string | null
          role: 'VISITOR' | 'EXHIBITOR' | 'COORDINATOR' | 'SUPER_ADMIN'
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name: string
          country?: string | null
          user_type?: string | null
          role?: 'VISITOR' | 'EXHIBITOR' | 'COORDINATOR' | 'SUPER_ADMIN'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          country?: string | null
          user_type?: string | null
          role?: 'VISITOR' | 'EXHIBITOR' | 'COORDINATOR' | 'SUPER_ADMIN'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      events: {
        Row: {
          id: string
          coordinator_id: string
          title: string
          description: string | null
          category: string | null
          location_text: string | null
          start_date: string
          end_date: string
          application_start_date: string | null
          application_end_date: string | null
          banner_url: string | null
          status: 'DRAFT' | 'OPEN_FOR_APPLICATIONS' | 'APPLICATIONS_CLOSED' | 'LIVE' | 'ENDED' | 'ARCHIVED'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          coordinator_id: string
          title: string
          description?: string | null
          category?: string | null
          location_text?: string | null
          start_date: string
          end_date: string
          application_start_date?: string | null
          application_end_date?: string | null
          banner_url?: string | null
          status?: 'DRAFT' | 'OPEN_FOR_APPLICATIONS' | 'APPLICATIONS_CLOSED' | 'LIVE' | 'ENDED' | 'ARCHIVED'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          coordinator_id?: string
          title?: string
          description?: string | null
          category?: string | null
          location_text?: string | null
          start_date?: string
          end_date?: string
          application_start_date?: string | null
          application_end_date?: string | null
          banner_url?: string | null
          status?: 'DRAFT' | 'OPEN_FOR_APPLICATIONS' | 'APPLICATIONS_CLOSED' | 'LIVE' | 'ENDED' | 'ARCHIVED'
          created_at?: string
          updated_at?: string
        }
      }
      event_spaces: {
        Row: {
          id: string
          event_id: string
          name: string
          type: string
          position_index: number | null
          capacity: number | null
          status: 'AVAILABLE' | 'RESERVED' | 'OCCUPIED'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          event_id: string
          name: string
          type: string
          position_index?: number | null
          capacity?: number | null
          status?: 'AVAILABLE' | 'RESERVED' | 'OCCUPIED'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          event_id?: string
          name?: string
          type?: string
          position_index?: number | null
          capacity?: number | null
          status?: 'AVAILABLE' | 'RESERVED' | 'OCCUPIED'
          created_at?: string
          updated_at?: string
        }
      }
      event_attendance: {
        Row: {
          id: string
          event_id: string
          visitor_id: string
          last_visited_at: string
        }
        Insert: {
          id?: string
          event_id: string
          visitor_id: string
          last_visited_at?: string
        }
        Update: {
          id?: string
          event_id?: string
          visitor_id?: string
          last_visited_at?: string
        }
      }
      exhibitor_applications: {
        Row: {
          id: string
          event_id: string
          exhibitor_id: string
          exhibitor_profile_id: string | null
          space_id: string | null
          pitch: string | null
          requested_booth_type: string | null
          status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'WITHDRAWN'
          rejection_reason: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          event_id: string
          exhibitor_id: string
          exhibitor_profile_id?: string | null
          space_id?: string | null
          pitch?: string | null
          requested_booth_type?: string | null
          status?: 'PENDING' | 'APPROVED' | 'REJECTED' | 'WITHDRAWN'
          rejection_reason?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          event_id?: string
          exhibitor_id?: string
          exhibitor_profile_id?: string | null
          space_id?: string | null
          pitch?: string | null
          requested_booth_type?: string | null
          status?: 'PENDING' | 'APPROVED' | 'REJECTED' | 'WITHDRAWN'
          rejection_reason?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      booth_content: {
        Row: {
          id: string
          event_id: string
          exhibitor_id: string
          space_id: string
          title: string
          tagline: string | null
          description: string | null
          banner_url: string | null
          video_type: 'RECORDED' | 'LIVE' | null
          video_url: string | null
          live_schedule_start: string | null
          live_schedule_end: string | null
          video_status: string | null
          booth_status: 'PREPARING' | 'OPEN' | 'AWAY'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          event_id: string
          exhibitor_id: string
          space_id: string
          title: string
          tagline?: string | null
          description?: string | null
          banner_url?: string | null
          video_type?: 'RECORDED' | 'LIVE' | null
          video_url?: string | null
          live_schedule_start?: string | null
          live_schedule_end?: string | null
          video_status?: string | null
          booth_status?: 'PREPARING' | 'OPEN' | 'AWAY'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          event_id?: string
          exhibitor_id?: string
          space_id?: string
          title?: string
          tagline?: string | null
          description?: string | null
          banner_url?: string | null
          video_type?: 'RECORDED' | 'LIVE' | null
          video_url?: string | null
          live_schedule_start?: string | null
          live_schedule_end?: string | null
          video_status?: string | null
          booth_status?: 'PREPARING' | 'OPEN' | 'AWAY'
          created_at?: string
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          booth_content_id: string
          name: string
          short_description: string | null
          long_description: string | null
          category: string | null
          price: number | null
          currency: string
          external_link: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          booth_content_id: string
          name: string
          short_description?: string | null
          long_description?: string | null
          category?: string | null
          price?: number | null
          currency?: string
          external_link?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          booth_content_id?: string
          name?: string
          short_description?: string | null
          long_description?: string | null
          category?: string | null
          price?: number | null
          currency?: string
          external_link?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      [key: string]: any
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_role: 'VISITOR' | 'EXHIBITOR' | 'COORDINATOR' | 'SUPER_ADMIN'
      event_status: 'DRAFT' | 'OPEN_FOR_APPLICATIONS' | 'APPLICATIONS_CLOSED' | 'LIVE' | 'ENDED' | 'ARCHIVED'
      application_status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'WITHDRAWN'
      booth_status: 'PREPARING' | 'OPEN' | 'AWAY'
      video_type: 'RECORDED' | 'LIVE'
    }
  }
}

