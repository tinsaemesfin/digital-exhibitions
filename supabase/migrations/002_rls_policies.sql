-- Enable Row Level Security on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE exhibitor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_spaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE exhibitor_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE booth_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE booth_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE booth_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_channels ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE global_categories ENABLE ROW LEVEL SECURITY;

-- Helper function to check if user is super admin
CREATE OR REPLACE FUNCTION is_super_admin(user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM profiles WHERE id = user_id AND role = 'SUPER_ADMIN'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Helper function to check if user is coordinator of event
CREATE OR REPLACE FUNCTION is_event_coordinator(user_id UUID, event_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM events WHERE id = event_id AND coordinator_id = user_id
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Profiles RLS Policies
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Super admins can view all profiles"
  ON profiles FOR SELECT
  USING (is_super_admin(auth.uid()));

CREATE POLICY "Super admins can update all profiles"
  ON profiles FOR UPDATE
  USING (is_super_admin(auth.uid()));

-- Exhibitor Profiles RLS Policies
CREATE POLICY "Users can view their own exhibitor profile"
  ON exhibitor_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own exhibitor profile"
  ON exhibitor_profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own exhibitor profile"
  ON exhibitor_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Anyone can view exhibitor profiles"
  ON exhibitor_profiles FOR SELECT
  USING (true);

CREATE POLICY "Super admins can manage all exhibitor profiles"
  ON exhibitor_profiles FOR ALL
  USING (is_super_admin(auth.uid()));

-- Events RLS Policies
CREATE POLICY "Public events are visible to everyone"
  ON events FOR SELECT
  USING (
    status IN ('OPEN_FOR_APPLICATIONS', 'APPLICATIONS_CLOSED', 'LIVE', 'ENDED')
    OR auth.uid() = coordinator_id
    OR is_super_admin(auth.uid())
  );

CREATE POLICY "Coordinators can create events"
  ON events FOR INSERT
  WITH CHECK (
    auth.uid() = coordinator_id
    AND ((SELECT role FROM profiles WHERE id = auth.uid()) = 'COORDINATOR' OR is_super_admin(auth.uid()))
  );

CREATE POLICY "Coordinators can update their own events"
  ON events FOR UPDATE
  USING (
    auth.uid() = coordinator_id
    OR is_super_admin(auth.uid())
  );

CREATE POLICY "Coordinators can delete their own events"
  ON events FOR DELETE
  USING (
    auth.uid() = coordinator_id
    OR is_super_admin(auth.uid())
  );

-- Event Spaces RLS Policies
CREATE POLICY "Anyone can view spaces for public events"
  ON event_spaces FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = event_spaces.event_id
      AND (events.status IN ('OPEN_FOR_APPLICATIONS', 'APPLICATIONS_CLOSED', 'LIVE', 'ENDED')
        OR events.coordinator_id = auth.uid()
        OR is_super_admin(auth.uid()))
    )
  );

CREATE POLICY "Coordinators can manage spaces for their events"
  ON event_spaces FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = event_spaces.event_id
      AND (events.coordinator_id = auth.uid() OR is_super_admin(auth.uid()))
    )
  );

-- Exhibitor Applications RLS Policies
CREATE POLICY "Exhibitors can view their own applications"
  ON exhibitor_applications FOR SELECT
  USING (
    auth.uid() = exhibitor_id
    OR EXISTS (
      SELECT 1 FROM events
      WHERE events.id = exhibitor_applications.event_id
      AND (events.coordinator_id = auth.uid() OR is_super_admin(auth.uid()))
    )
  );

CREATE POLICY "Exhibitors can create applications"
  ON exhibitor_applications FOR INSERT
  WITH CHECK (
    auth.uid() = exhibitor_id
    AND EXISTS (
      SELECT 1 FROM events
      WHERE events.id = exhibitor_applications.event_id
      AND events.status = 'OPEN_FOR_APPLICATIONS'
    )
  );

CREATE POLICY "Coordinators can update applications for their events"
  ON exhibitor_applications FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = exhibitor_applications.event_id
      AND (events.coordinator_id = auth.uid() OR is_super_admin(auth.uid()))
    )
  );

CREATE POLICY "Exhibitors can withdraw their own applications"
  ON exhibitor_applications FOR UPDATE
  USING (auth.uid() = exhibitor_id);

-- Booth Content RLS Policies
CREATE POLICY "Anyone can view booth content for public events"
  ON booth_content FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = booth_content.event_id
      AND events.status IN ('LIVE', 'ENDED')
    )
    OR auth.uid() = exhibitor_id
    OR EXISTS (
      SELECT 1 FROM events
      WHERE events.id = booth_content.event_id
      AND (events.coordinator_id = auth.uid() OR is_super_admin(auth.uid()))
    )
  );

CREATE POLICY "Exhibitors can manage their own booth content"
  ON booth_content FOR ALL
  USING (
    auth.uid() = exhibitor_id
    OR EXISTS (
      SELECT 1 FROM events
      WHERE events.id = booth_content.event_id
      AND (events.coordinator_id = auth.uid() OR is_super_admin(auth.uid()))
    )
  );

-- Products RLS Policies
CREATE POLICY "Anyone can view products for public events"
  ON products FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM booth_content
      JOIN events ON events.id = booth_content.event_id
      WHERE booth_content.id = products.booth_content_id
      AND events.status IN ('LIVE', 'ENDED')
    )
    OR EXISTS (
      SELECT 1 FROM booth_content
      WHERE booth_content.id = products.booth_content_id
      AND booth_content.exhibitor_id = auth.uid()
    )
  );

CREATE POLICY "Exhibitors can manage products for their booths"
  ON products FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM booth_content
      WHERE booth_content.id = products.booth_content_id
      AND booth_content.exhibitor_id = auth.uid()
    )
  );

-- Product Images RLS Policies
CREATE POLICY "Anyone can view product images"
  ON product_images FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM products
      JOIN booth_content ON booth_content.id = products.booth_content_id
      JOIN events ON events.id = booth_content.event_id
      WHERE products.id = product_images.product_id
      AND (events.status IN ('LIVE', 'ENDED')
        OR booth_content.exhibitor_id = auth.uid())
    )
  );

CREATE POLICY "Exhibitors can manage product images"
  ON product_images FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM products
      JOIN booth_content ON booth_content.id = products.booth_content_id
      WHERE products.id = product_images.product_id
      AND booth_content.exhibitor_id = auth.uid()
    )
  );

-- Booth Resources RLS Policies
CREATE POLICY "Anyone can view resources for public events"
  ON booth_resources FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM booth_content
      JOIN events ON events.id = booth_content.event_id
      WHERE booth_content.id = booth_resources.booth_content_id
      AND events.status IN ('LIVE', 'ENDED')
    )
  );

CREATE POLICY "Exhibitors can manage resources for their booths"
  ON booth_resources FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM booth_content
      WHERE booth_content.id = booth_resources.booth_content_id
      AND booth_content.exhibitor_id = auth.uid()
    )
  );

-- Event Attendance RLS Policies
CREATE POLICY "Users can view their own attendance"
  ON event_attendance FOR SELECT
  USING (auth.uid() = visitor_id);

CREATE POLICY "Users can create their own attendance"
  ON event_attendance FOR INSERT
  WITH CHECK (auth.uid() = visitor_id);

CREATE POLICY "Users can update their own attendance"
  ON event_attendance FOR UPDATE
  USING (auth.uid() = visitor_id);

CREATE POLICY "Coordinators can view attendance for their events"
  ON event_attendance FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = event_attendance.event_id
      AND (events.coordinator_id = auth.uid() OR is_super_admin(auth.uid()))
    )
  );

-- Booth Visits RLS Policies
CREATE POLICY "Users can create their own booth visits"
  ON booth_visits FOR INSERT
  WITH CHECK (auth.uid() = visitor_id);

CREATE POLICY "Coordinators and exhibitors can view visits"
  ON booth_visits FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM booth_content
      WHERE booth_content.id = booth_visits.booth_content_id
      AND (booth_content.exhibitor_id = auth.uid()
        OR EXISTS (
          SELECT 1 FROM events
          WHERE events.id = booth_content.event_id
          AND (events.coordinator_id = auth.uid() OR is_super_admin(auth.uid()))
        ))
    )
  );

-- Favorites RLS Policies
CREATE POLICY "Users can manage their own favorites"
  ON favorites FOR ALL
  USING (auth.uid() = user_id);

-- Chat Channels RLS Policies
CREATE POLICY "Anyone can view channels for public events"
  ON chat_channels FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = chat_channels.event_id
      AND events.status = 'LIVE'
    )
  );

-- Chat Messages RLS Policies
CREATE POLICY "Users can view messages in channels they have access to"
  ON chat_messages FOR SELECT
  USING (
    (is_private = FALSE AND EXISTS (
      SELECT 1 FROM chat_channels
      JOIN events ON events.id = chat_channels.event_id
      WHERE chat_channels.id = chat_messages.channel_id
      AND events.status = 'LIVE'
    ))
    OR (is_private = TRUE AND (auth.uid() = sender_id OR auth.uid() = recipient_id))
    OR is_super_admin(auth.uid())
  );

CREATE POLICY "Users can send messages"
  ON chat_messages FOR INSERT
  WITH CHECK (
    auth.uid() = sender_id
    AND (
      (is_private = FALSE AND EXISTS (
        SELECT 1 FROM chat_channels
        JOIN events ON events.id = chat_channels.event_id
        WHERE chat_channels.id = chat_messages.channel_id
        AND events.status = 'LIVE'
      ))
      OR (is_private = TRUE AND recipient_id IS NOT NULL)
    )
  );

CREATE POLICY "Super admins can moderate messages"
  ON chat_messages FOR UPDATE
  USING (is_super_admin(auth.uid()));

-- Notifications RLS Policies
CREATE POLICY "Users can view their own notifications"
  ON notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications"
  ON notifications FOR UPDATE
  USING (auth.uid() = user_id);

-- Global Categories RLS Policies
CREATE POLICY "Anyone can view global categories"
  ON global_categories FOR SELECT
  USING (true);

CREATE POLICY "Super admins can manage global categories"
  ON global_categories FOR ALL
  USING (is_super_admin(auth.uid()));

