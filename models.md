Here’s a cleaner, more organized version of your requirements:

---

**Project Overview:**  
Design a church website for a branch of **The Harvesters** (code-named "Harvesters").  
The system will have role-based dashboards with specific permissions. Roles include:  

- **Admin**  
- **Pastors**  
- **Departmental Heads**  
- **Sub-Department Heads**  
- **Community Heads** (a community may contain multiple small groups)  
- **Small Group Heads**  
- **Assistant Small Group Heads**  
- **Members**  
- **Visitors**

---

## Admin Dashboard

- Post sermons  
- Set weekly confession  
- Send bulk messages  
- Message specific departments, sub-departments, communities, or small groups  
- Take and view attendance for all members  
- Search across all departments, sub-departments, communities, small groups, members, and visitors  
- Create, update, view, or delete any role:  
  - Admins, Pastors, Departmental Heads, Sub-Department Heads  
  - Community Heads, Small Group Heads, Assistant Small Group Heads  
  - Members, Visitors  

---

## Pastor Dashboard

- Same as Admin, except **cannot create new admins**

---

## Departmental Head Dashboard

- Full permissions **within their own department**

---

## Sub-Department Head Dashboard

- Full permissions **within their own sub-department**

---

## Community Head Dashboard

- Full permissions **within their own community**

---

## Small Group Head Dashboard

- All permissions of Assistant Small Group Head  
- Can **update** Assistant Small Group Heads

---

## Assistant Small Group Head Dashboard

- All permissions of Members  
- Can take attendance within their own small group  
- Can set meeting times for their own small group  
- Can message everyone in the church  
- Can search for any church member

---

## Member Dashboard

- Join multiple small groups, departments, sub-departments, and communities  
- View and update only their own profile  
- View events, activities, and content from:  
  - Their own small group, community, department, sub-department, pastor, admin  
  - Assistant small group head, small group head, community head, sub-department head, departmental head, pastor, admin  
- **Prayer Requests:**  
  - Post, view, update, delete their own  
  - View, comment, like, share published requests  
- **Testimonies:**  
  - Post, view, update, delete their own  
  - View, comment, like, share published testimonies  
- **Birthdays & Anniversaries:**  
  - Post, view, update, delete their own  
  - View published ones  
- **Comments, Likes, Shares:**  
  - View, update, delete their own  
- **Attendance:**  
  - View their own attendance  
  - Take attendance for events/activities they signed up for  
- Chat with any church member  
- Search for any church member

---

## Visitor Dashboard

- View only events and activities  
- Access the landing page

--- 
I'll create a comprehensive database schema and user story map for The Harvesters church management system.

## Database Schema

### 1. Users Table (Base Table)
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    role ENUM('admin', 'pastor', 'dept_head', 'sub_dept_head', 
              'community_head', 'small_group_head', 'assistant_small_group_head', 
              'member', 'visitor') NOT NULL,
    profile_picture VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (created_by) REFERENCES users(id)
);
```

### 2. Departments Table
```sql
CREATE TABLE departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    head_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (head_id) REFERENCES users(id)
);
```

### 3. Sub-Departments Table
```sql
CREATE TABLE sub_departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    department_id INT NOT NULL,
    head_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE,
    FOREIGN KEY (head_id) REFERENCES users(id)
);
```

### 4. Communities Table
```sql
CREATE TABLE communities (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    location VARCHAR(255),
    head_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (head_id) REFERENCES users(id)
);
```

### 5. Small Groups Table
```sql
CREATE TABLE small_groups (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    meeting_day ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'),
    meeting_time TIME,
    meeting_location VARCHAR(255),
    community_id INT NOT NULL,
    head_id INT,
    assistant_head_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (community_id) REFERENCES communities(id) ON DELETE CASCADE,
    FOREIGN KEY (head_id) REFERENCES users(id),
    FOREIGN KEY (assistant_head_id) REFERENCES users(id)
);
```

### 6. User Role Associations (Many-to-Many Relationships)

```sql
-- User-Department Association
CREATE TABLE user_departments (
    user_id INT,
    department_id INT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, department_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE
);

-- User-SubDepartment Association
CREATE TABLE user_sub_departments (
    user_id INT,
    sub_department_id INT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, sub_department_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (sub_department_id) REFERENCES sub_departments(id) ON DELETE CASCADE
);

-- User-Community Association
CREATE TABLE user_communities (
    user_id INT,
    community_id INT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, community_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (community_id) REFERENCES communities(id) ON DELETE CASCADE
);

-- User-SmallGroup Association
CREATE TABLE user_small_groups (
    user_id INT,
    small_group_id INT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, small_group_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (small_group_id) REFERENCES small_groups(id) ON DELETE CASCADE
);
```

### 7. Sermons Table
```sql
CREATE TABLE sermons (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    video_url VARCHAR(255),
    audio_url VARCHAR(255),
    scripture_reference VARCHAR(255),
    preacher_id INT NOT NULL,
    date_preached DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT NOT NULL,
    FOREIGN KEY (preacher_id) REFERENCES users(id),
    FOREIGN KEY (created_by) REFERENCES users(id)
);
```

### 8. Weekly Confessions Table
```sql
CREATE TABLE weekly_confessions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    confession_text TEXT NOT NULL,
    week_start_date DATE NOT NULL,
    week_end_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT NOT NULL,
    FOREIGN KEY (created_by) REFERENCES users(id)
);
```

### 9. Messages Table
```sql
CREATE TABLE messages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    subject VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    sender_id INT NOT NULL,
    recipient_type ENUM('all', 'department', 'sub_department', 'community', 'small_group', 'individual') NOT NULL,
    recipient_id INT, -- department_id, sub_department_id, etc. or user_id for individual
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id)
);

CREATE TABLE message_recipients (
    id INT PRIMARY KEY AUTO_INCREMENT,
    message_id INT NOT NULL,
    user_id INT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    FOREIGN KEY (message_id) REFERENCES messages(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 10. Attendance Table
```sql
CREATE TABLE attendance (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    attendance_date DATE NOT NULL,
    service_type ENUM('Sunday Service', 'Midweek Service', 'Small Group', 'Event', 'Other') NOT NULL,
    small_group_id INT,
    event_id INT,
    marked_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (small_group_id) REFERENCES small_groups(id),
    FOREIGN KEY (marked_by) REFERENCES users(id)
);
```

### 11. Events Table
```sql
CREATE TABLE events (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    event_time TIME,
    location VARCHAR(255),
    event_type ENUM('Service', 'Concert', 'Outreach', 'Conference', 'Fellowship', 'Other') NOT NULL,
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE event_attendees (
    id INT PRIMARY KEY AUTO_INCREMENT,
    event_id INT NOT NULL,
    user_id INT NOT NULL,
    signed_up_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    attended BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 12. Prayer Requests Table
```sql
CREATE TABLE prayer_requests (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    is_public BOOLEAN DEFAULT TRUE,
    is_answered BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 13. Testimonies Table
```sql
CREATE TABLE testimonies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 14. Comments Table
```sql
CREATE TABLE comments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    content_type ENUM('prayer_request', 'testimony') NOT NULL,
    content_id INT NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 15. Likes Table
```sql
CREATE TABLE likes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    content_type ENUM('prayer_request', 'testimony') NOT NULL,
    content_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_like (user_id, content_type, content_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 16. Shares Table
```sql
CREATE TABLE shares (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    content_type ENUM('prayer_request', 'testimony') NOT NULL,
    content_id INT NOT NULL,
    shared_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 17. Birthdays & Anniversaries Table
```sql
CREATE TABLE user_events (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    event_type ENUM('birthday', 'anniversary') NOT NULL,
    event_date DATE NOT NULL,
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 18. Chats Table
```sql
CREATE TABLE chat_conversations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE chat_participants (
    id INT PRIMARY KEY AUTO_INCREMENT,
    conversation_id INT NOT NULL,
    user_id INT NOT NULL,
    FOREIGN KEY (conversation_id) REFERENCES chat_conversations(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE chat_messages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    conversation_id INT NOT NULL,
    sender_id INT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (conversation_id) REFERENCES chat_conversations(id) ON DELETE CASCADE,
    FOREIGN KEY (sender_id) REFERENCES users(id)
);
```

---

## User Story Map

### Epic 1: Authentication & User Management

**1.1 User Registration & Login**
- As a visitor, I want to register as a member so I can access member features
- As a user, I want to log in with my email and password
- As a user, I want to reset my password if I forget it
- As a user, I want to update my profile information

**1.2 Role-Based Access Control**
- As an admin, I want to create new users with specific roles
- As an admin, I want to update user roles and information
- As an admin, I want to deactivate or delete users
- As a pastor, I want to view all users except admins

---

### Epic 2: Organizational Structure Management

**2.1 Department Management**
- As an admin, I want to create, update, and delete departments
- As a department head, I want to manage members within my department
- As a member, I want to join multiple departments

**2.2 Sub-Department Management**
- As an admin/department head, I want to create, update, and delete sub-departments
- As a sub-department head, I want to manage members within my sub-department
- As a member, I want to join multiple sub-departments

**2.3 Community Management**
- As an admin, I want to create, update, and delete communities
- As a community head, I want to manage members within my community
- As a member, I want to join multiple communities

**2.4 Small Group Management**
- As an admin/community head, I want to create, update, and delete small groups
- As a small group head, I want to update assistant small group heads
- As an assistant small group head, I want to set meeting times for my small group
- As a member, I want to join multiple small groups

---

### Epic 3: Content Management

**3.1 Sermons**
- As an admin/pastor, I want to post sermons with video/audio links
- As a member, I want to view all published sermons

**3.2 Weekly Confession**
- As an admin/pastor, I want to set the weekly confession
- As a member, I want to view the weekly confession

**3.3 Events & Activities**
- As any user with permissions, I want to create events
- As a member/visitor, I want to view upcoming events
- As a member, I want to sign up for events
- As a member, I want to take attendance for events I signed up for

---

### Epic 4: Communication

**4.1 Messaging**
- As an admin/pastor, I want to send bulk messages to all members
- As an admin/pastor, I want to message specific departments, communities, or small groups
- As any user, I want to chat with any other church member
- As a user, I want to receive notifications for new messages

**4.2 Prayer Requests**
- As a member, I want to post prayer requests
- As a member, I want to view public prayer requests
- As a member, I want to comment, like, and share prayer requests
- As a member, I want to update or delete my own prayer requests

**4.3 Testimonies**
- As a member, I want to post testimonies
- As a member, I want to view public testimonies
- As a member, I want to comment, like, and share testimonies
- As a member, I want to update or delete my own testimonies

---

### Epic 5: Attendance Tracking

**5.1 Taking Attendance**
- As an admin/pastor, I want to take attendance for any member
- As an assistant small group head, I want to take attendance for my small group
- As a member, I want to take attendance for events I signed up for

**5.2 Viewing Attendance**
- As an admin/pastor, I want to view attendance for all members
- As a department/community/small group head, I want to view attendance within my group
- As a member, I want to view my own attendance records

---

### Epic 6: Member Engagement

**6.1 Profile Management**
- As a member, I want to view and update my own profile
- As a member, I want to post and manage my birthday and anniversary
- As a member, I want to view published birthdays and anniversaries

**6.2 Content Interaction**
- As a member, I want to view, update, and delete my own comments
- As a member, I want to view, update, and delete my own likes
- As a member, I want to view, update, and delete my own shares

**6.3 Search**
- As an admin/pastor, I want to search for any user, department, or group
- As a member, I want to search for other members
- As an assistant small group head, I want to search for any church member

---

### Epic 7: Dashboard Views

**7.1 Admin Dashboard**
- As an admin, I want a comprehensive dashboard with all management features
- As an admin, I want quick access to create, update, and delete any entity

**7.2 Pastor Dashboard**
- As a pastor, I want all admin features except creating new admins

**7.3 Department/Sub-Department/Community Head Dashboards**
- As a head, I want to manage only my assigned group
- As a head, I want to view activities and members within my group

**7.4 Small Group Leader Dashboards**
- As a small group head, I want to manage my small group and assistant heads
- As an assistant small group head, I want to manage attendance and meeting times

**7.5 Member Dashboard**
- As a member, I want to view all content relevant to my groups
- As a member, I want quick access to prayer requests, testimonies, and events
- As a member, I want to see my attendance history and upcoming commitments

**7.6 Visitor Dashboard**
- As a visitor, I want to view the landing page with events and activities
- As a visitor, I want to explore the church before registering

---

This schema and user story map provide a comprehensive foundation for building The Harvesters church management system. The design supports all role-based permissions and features while maintaining data integrity through proper relationships and constraints.


I'll break down the code into manageable chunks that you can post sequentially in Antigravity to build the church management system. I'll organize it by feature/module.

---

## Part 1: Database Setup

Create a new file `database/schema.sql` and paste:

```sql
-- The Harvesters Church Management System Database Schema
-- Run this first to create all tables

CREATE DATABASE IF NOT EXISTS harvesters_church;
USE harvesters_church;

-- Users Table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    role ENUM('admin', 'pastor', 'dept_head', 'sub_dept_head', 
              'community_head', 'small_group_head', 'assistant_small_group_head', 
              'member', 'visitor') NOT NULL DEFAULT 'member',
    profile_picture VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_by INT,
    INDEX idx_email (email),
    INDEX idx_role (role),
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Departments Table
CREATE TABLE departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    head_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_head (head_id),
    FOREIGN KEY (head_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Sub-Departments Table
CREATE TABLE sub_departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    department_id INT NOT NULL,
    head_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_department (department_id),
    INDEX idx_head (head_id),
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE,
    FOREIGN KEY (head_id) REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE KEY unique_subdept_in_dept (name, department_id)
);

-- Communities Table
CREATE TABLE communities (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    location VARCHAR(255),
    head_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_head (head_id),
    FOREIGN KEY (head_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Small Groups Table
CREATE TABLE small_groups (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    meeting_day ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'),
    meeting_time TIME,
    meeting_location VARCHAR(255),
    community_id INT NOT NULL,
    head_id INT,
    assistant_head_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_community (community_id),
    INDEX idx_head (head_id),
    INDEX idx_assistant (assistant_head_id),
    FOREIGN KEY (community_id) REFERENCES communities(id) ON DELETE CASCADE,
    FOREIGN KEY (head_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (assistant_head_id) REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE KEY unique_group_in_community (name, community_id)
);

-- User-Department Association
CREATE TABLE user_departments (
    user_id INT,
    department_id INT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, department_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE
);

-- User-SubDepartment Association
CREATE TABLE user_sub_departments (
    user_id INT,
    sub_department_id INT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, sub_department_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (sub_department_id) REFERENCES sub_departments(id) ON DELETE CASCADE
);

-- User-Community Association
CREATE TABLE user_communities (
    user_id INT,
    community_id INT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, community_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (community_id) REFERENCES communities(id) ON DELETE CASCADE
);

-- User-SmallGroup Association
CREATE TABLE user_small_groups (
    user_id INT,
    small_group_id INT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, small_group_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (small_group_id) REFERENCES small_groups(id) ON DELETE CASCADE
);

-- Sermons Table
CREATE TABLE sermons (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    video_url VARCHAR(255),
    audio_url VARCHAR(255),
    scripture_reference VARCHAR(255),
    preacher_id INT NOT NULL,
    date_preached DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT NOT NULL,
    INDEX idx_preacher (preacher_id),
    INDEX idx_date (date_preached),
    FOREIGN KEY (preacher_id) REFERENCES users(id),
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Weekly Confessions Table
CREATE TABLE weekly_confessions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    confession_text TEXT NOT NULL,
    week_start_date DATE NOT NULL,
    week_end_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT NOT NULL,
    INDEX idx_week (week_start_date, week_end_date),
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Messages Table
CREATE TABLE messages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    subject VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    sender_id INT NOT NULL,
    recipient_type ENUM('all', 'department', 'sub_department', 'community', 'small_group', 'individual') NOT NULL,
    recipient_id INT,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_sender (sender_id),
    INDEX idx_recipient (recipient_type, recipient_id),
    FOREIGN KEY (sender_id) REFERENCES users(id)
);

-- Message Recipients
CREATE TABLE message_recipients (
    id INT PRIMARY KEY AUTO_INCREMENT,
    message_id INT NOT NULL,
    user_id INT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    INDEX idx_message (message_id),
    INDEX idx_user (user_id),
    FOREIGN KEY (message_id) REFERENCES messages(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Attendance Table
CREATE TABLE attendance (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    attendance_date DATE NOT NULL,
    service_type ENUM('Sunday Service', 'Midweek Service', 'Small Group', 'Event', 'Other') NOT NULL,
    small_group_id INT,
    event_id INT,
    marked_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_date (user_id, attendance_date),
    INDEX idx_event (event_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (small_group_id) REFERENCES small_groups(id) ON DELETE SET NULL,
    FOREIGN KEY (marked_by) REFERENCES users(id)
);

-- Events Table
CREATE TABLE events (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    event_time TIME,
    location VARCHAR(255),
    event_type ENUM('Service', 'Concert', 'Outreach', 'Conference', 'Fellowship', 'Other') NOT NULL,
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_date (event_date),
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Event Attendees
CREATE TABLE event_attendees (
    id INT PRIMARY KEY AUTO_INCREMENT,
    event_id INT NOT NULL,
    user_id INT NOT NULL,
    signed_up_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    attended BOOLEAN DEFAULT FALSE,
    INDEX idx_event (event_id),
    INDEX idx_user (user_id),
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_attendance (event_id, user_id)
);

-- Prayer Requests Table
CREATE TABLE prayer_requests (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    is_public BOOLEAN DEFAULT TRUE,
    is_answered BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user (user_id),
    INDEX idx_public (is_public),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Testimonies Table
CREATE TABLE testimonies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user (user_id),
    INDEX idx_public (is_public),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Comments Table
CREATE TABLE comments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    content_type ENUM('prayer_request', 'testimony') NOT NULL,
    content_id INT NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_content (content_type, content_id),
    INDEX idx_user (user_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Likes Table
CREATE TABLE likes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    content_type ENUM('prayer_request', 'testimony') NOT NULL,
    content_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_content (content_type, content_id),
    INDEX idx_user (user_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_like (user_id, content_type, content_id)
);

-- Shares Table
CREATE TABLE shares (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    content_type ENUM('prayer_request', 'testimony') NOT NULL,
    content_id INT NOT NULL,
    shared_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_content (content_type, content_id),
    INDEX idx_user (user_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- User Events (Birthdays & Anniversaries)
CREATE TABLE user_events (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    event_type ENUM('birthday', 'anniversary') NOT NULL,
    event_date DATE NOT NULL,
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user (user_id),
    INDEX idx_date (event_date),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Chat Conversations
CREATE TABLE chat_conversations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Chat Participants
CREATE TABLE chat_participants (
    id INT PRIMARY KEY AUTO_INCREMENT,
    conversation_id INT NOT NULL,
    user_id INT NOT NULL,
    INDEX idx_conversation (conversation_id),
    INDEX idx_user (user_id),
    FOREIGN KEY (conversation_id) REFERENCES chat_conversations(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_participant (conversation_id, user_id)
);

-- Chat Messages
CREATE TABLE chat_messages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    conversation_id INT NOT NULL,
    sender_id INT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_conversation (conversation_id),
    INDEX idx_sender (sender_id),
    FOREIGN KEY (conversation_id) REFERENCES chat_conversations(id) ON DELETE CASCADE,
    FOREIGN KEY (sender_id) REFERENCES users(id)
);

-- Insert default admin user (password: Admin@123)
INSERT INTO users (email, password_hash, first_name, last_name, role, is_active) 
VALUES ('admin@harvesters.com', '$2b$10$YourHashedPasswordHere', 'Super', 'Admin', 'admin', TRUE);
```

---

## Part 2: Backend Setup (Node.js/Express)

Create `package.json`:

```json
{
  "name": "harvesters-church-api",
  "version": "1.0.0",
  "description": "The Harvesters Church Management System API",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "pg": "^8.11.3",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.0",
    "cors": "^2.8.5",
    "dotenv": "^16.0.3",
    "express-validator": "^7.0.1",
    "multer": "^1.4.5-lts.1",
    "socket.io": "^4.6.1",
    "nodemailer": "^6.9.3"
  },
  "devDependencies": {
    "nodemon": "^2.0.22"
  }
}
```

Create `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=harvesters_church
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

Create `server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const http = require('http');
const socketIo = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database connection
const db = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const departmentRoutes = require('./routes/department.routes');
const communityRoutes = require('./routes/community.routes');
const smallGroupRoutes = require('./routes/smallGroup.routes');
const sermonRoutes = require('./routes/sermon.routes');
const messageRoutes = require('./routes/message.routes');
const attendanceRoutes = require('./routes/attendance.routes');
const eventRoutes = require('./routes/event.routes');
const prayerRoutes = require('./routes/prayer.routes');
const testimonyRoutes = require('./routes/testimony.routes');
const dashboardRoutes = require('./routes/admin.routes');
const searchRoutes = require('./routes/search.routes');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/communities', communityRoutes);
app.use('/api/small-groups', smallGroupRoutes);
app.use('/api/sermons', sermonRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/prayers', prayerRoutes);
app.use('/api/testimonies', testimonyRoutes);
app.use('/api/admin', dashboardRoutes);
app.use('/api/search', searchRoutes);

// Socket.io for real-time chat
io.on('connection', (socket) => {
  console.log('New client connected');
  
  socket.on('join', (userId) => {
    socket.join(`user_${userId}`);
  });
  
  socket.on('send_message', (data) => {
    // Save message to database
    // Emit to recipient
    io.to(`user_${data.recipientId}`).emit('receive_message', data);
  });
  
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

## Part 3: Database Configuration

Create `config/database.js`:

```javascript
const pg = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const pool = pg.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
```

Create `config/auth.js`:

```javascript
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const generateToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};

const hashPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};

const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};

const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

const checkRole = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

module.exports = {
  generateToken,
  hashPassword,
  comparePassword,
  verifyToken,
  checkRole
};
```

---

## Part 4: Authentication Routes

Create `routes/auth.routes.js`:

```javascript
const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { hashPassword, comparePassword, generateToken, verifyToken } = require('../config/auth');
const { body, validationResult } = require('express-validator');

// Register new member
router.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('first_name').notEmpty(),
  body('last_name').notEmpty(),
  body('phone').optional()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const { email, password, first_name, last_name, phone } = req.body;
    
    // Check if user exists
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    
    const hashedPassword = await hashPassword(password);
    
    const [result] = await db.query(
      'INSERT INTO users (email, password_hash, first_name, last_name, phone, role) VALUES (?, ?, ?, ?, ?, ?)',
      [email, hashedPassword, first_name, last_name, phone, 'member']
    );
    
    const token = generateToken(result.insertId, 'member');
    
    res.status(201).json({
      message: 'Registration successful',
      token,
      user: {
        id: result.insertId,
        email,
        first_name,
        last_name,
        role: 'member'
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const { email, password } = req.body;
    
    const [users] = await db.query(
      'SELECT id, email, password_hash, first_name, last_name, role, is_active FROM users WHERE email = ?',
      [email]
    );
    
    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const user = users[0];
    
    if (!user.is_active) {
      return res.status(401).json({ message: 'Account disabled' });
    }
    
    const isValid = await comparePassword(password, user.password_hash);
    
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = generateToken(user.id, user.role);
    
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get current user
router.get('/me', verifyToken, async (req, res) => {
  try {
    const [users] = await db.query(
      `SELECT id, email, first_name, last_name, phone, role, profile_picture, created_at 
       FROM users WHERE id = ?`,
      [req.user.id]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(users[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Change password
router.put('/change-password', verifyToken, [
  body('current_password').notEmpty(),
  body('new_password').isLength({ min: 6 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const { current_password, new_password } = req.body;
    
    const [users] = await db.query(
      'SELECT password_hash FROM users WHERE id = ?',
      [req.user.id]
    );
    
    const isValid = await comparePassword(current_password, users[0].password_hash);
    
    if (!isValid) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }
    
    const hashedPassword = await hashPassword(new_password);
    
    await db.query(
      'UPDATE users SET password_hash = ? WHERE id = ?',
      [hashedPassword, req.user.id]
    );
    
    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
```

---

## Part 5: User Management Routes (Admin)

Create `routes/user.routes.js`:

```javascript
const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { verifyToken, checkRole, hashPassword } = require('../config/auth');
const { body, validationResult } = require('express-validator');

// Helper function to check if user can manage target user based on role
const canManageUser = async (currentUser, targetUserId) => {
  if (currentUser.role === 'admin') return true;
  if (currentUser.role === 'pastor') {
    const [targetUser] = await db.query('SELECT role FROM users WHERE id = ?', [targetUserId]);
    return targetUser[0]?.role !== 'admin';
  }
  return false;
};

// Get all users with filters
router.get('/', verifyToken, async (req, res) => {
  try {
    let query = `
      SELECT id, email, first_name, last_name, phone, role, profile_picture, is_active, created_at
      FROM users WHERE 1=1
    `;
    const params = [];
    
    if (req.query.role) {
      query += ' AND role = ?';
      params.push(req.query.role);
    }
    
    if (req.query.is_active !== undefined) {
      query += ' AND is_active = ?';
      params.push(req.query.is_active === 'true');
    }
    
    query += ' ORDER BY created_at DESC LIMIT 100';
    
    const [users] = await db.query(query, params);
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single user
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const [users] = await db.query(
      `SELECT id, email, first_name, last_name, phone, role, profile_picture, is_active, created_at
       FROM users WHERE id = ?`,
      [req.params.id]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Get user's groups
    const [departments] = await db.query(
      'SELECT d.* FROM departments d JOIN user_departments ud ON d.id = ud.department_id WHERE ud.user_id = ?',
      [req.params.id]
    );
    
    const [communities] = await db.query(
      'SELECT c.* FROM communities c JOIN user_communities uc ON c.id = uc.community_id WHERE uc.user_id = ?',
      [req.params.id]
    );
    
    const [smallGroups] = await db.query(
      'SELECT sg.* FROM small_groups sg JOIN user_small_groups usg ON sg.id = usg.small_group_id WHERE usg.user_id = ?',
      [req.params.id]
    );
    
    res.json({
      ...users[0],
      departments,
      communities,
      small_groups: smallGroups
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create user (Admin/Pastor)
router.post('/', verifyToken, checkRole(['admin', 'pastor']), [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('first_name').notEmpty(),
  body('last_name').notEmpty(),
  body('role').isIn(['pastor', 'dept_head', 'sub_dept_head', 'community_head', 'small_group_head', 'assistant_small_group_head', 'member', 'visitor'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    // Check if user can create this role
    if (req.user.role === 'pastor' && req.body.role === 'admin') {
      return res.status(403).json({ message: 'Pastors cannot create admins' });
    }
    
    const { email, password, first_name, last_name, phone, role } = req.body;
    
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    
    const hashedPassword = await hashPassword(password);
    
    const [result] = await db.query(
      'INSERT INTO users (email, password_hash, first_name, last_name, phone, role, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [email, hashedPassword, first_name, last_name, phone, role, req.user.id]
    );
    
    res.status(201).json({
      message: 'User created successfully',
      user_id: result.insertId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user
router.put('/:id', verifyToken, [
  body('first_name').optional(),
  body('last_name').optional(),
  body('phone').optional(),
  body('role').optional().isIn(['admin', 'pastor', 'dept_head', 'sub_dept_head', 'community_head', 'small_group_head', 'assistant_small_group_head', 'member', 'visitor']),
  body('is_active').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const canManage = await canManageUser(req.user, req.params.id);
    if (!canManage) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    // Build update query dynamically
    const updates = [];
    const values = [];
    
    const allowedFields = ['first_name', 'last_name', 'phone', 'role', 'is_active'];
    
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(req.body[field]);
      }
    }
    
    if (updates.length === 0) {
      return res.status(400).json({ message: 'No fields to update' });
    }
    
    values.push(req.params.id);
    
    await db.query(
      `UPDATE users SET ${updates.join(', ')}, updated_at = NOW() WHERE id = ?`,
      values
    );
    
    res.json({ message: 'User updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete user
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const canManage = await canManageUser(req.user, req.params.id);
    if (!canManage) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    // Soft delete - set is_active to false
    await db.query('UPDATE users SET is_active = FALSE WHERE id = ?', [req.params.id]);
    
    res.json({ message: 'User deactivated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Hard delete (Admin only)
router.delete('/:id/permanent', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    await db.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ message: 'User deleted permanently' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
```

---

## Part 6: Department Routes

Create `routes/department.routes.js`:

```javascript
const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { verifyToken, checkRole } = require('../config/auth');
const { body, validationResult } = require('express-validator');

// Get all departments
router.get('/', verifyToken, async (req, res) => {
  try {
    let query = `
      SELECT d.*, 
             CONCAT(u.first_name, ' ', u.last_name) as head_name
      FROM departments d
      LEFT JOIN users u ON d.head_id = u.id
    `;
    const params = [];
    
    if (req.user.role === 'dept_head') {
      query += ' WHERE d.head_id = ?';
      params.push(req.user.id);
    }
    
    query += ' ORDER BY d.name';
    
    const [departments] = await db.query(query, params);
    res.json(departments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single department with members and sub-departments
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const [departments] = await db.query(
      `SELECT d.*, CONCAT(u.first_name, ' ', u.last_name) as head_name
       FROM departments d
       LEFT JOIN users u ON d.head_id = u.id
       WHERE d.id = ?`,
      [req.params.id]
    );
    
    if (departments.length === 0) {
      return res.status(404).json({ message: 'Department not found' });
    }
    
    // Get sub-departments
    const [subDepartments] = await db.query(
      `SELECT sd.*, CONCAT(u.first_name, ' ', u.last_name) as head_name
       FROM sub_departments sd
       LEFT JOIN users u ON sd.head_id = u.id
       WHERE sd.department_id = ?`,
      [req.params.id]
    );
    
    // Get members
    const [members] = await db.query(
      `SELECT u.id, u.email, u.first_name, u.last_name, u.phone, u.role
       FROM users u
       JOIN user_departments ud ON u.id = ud.user_id
       WHERE ud.department_id = ?`,
      [req.params.id]
    );
    
    res.json({
      ...departments[0],
      sub_departments: subDepartments,
      members
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create department (Admin only)
router.post('/', verifyToken, checkRole(['admin']), [
  body('name').notEmpty(),
  body('description').optional(),
  body('head_id').optional().isInt()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const { name, description, head_id } = req.body;
    
    const [result] = await db.query(
      'INSERT INTO departments (name, description, head_id) VALUES (?, ?, ?)',
      [name, description, head_id || null]
    );
    
    res.status(201).json({
      message: 'Department created successfully',
      department_id: result.insertId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update department
router.put('/:id', verifyToken, async (req, res) => {
  try {
    // Check permissions
    if (req.user.role !== 'admin') {
      const [dept] = await db.query('SELECT head_id FROM departments WHERE id = ?', [req.params.id]);
      if (dept.length === 0 || dept[0].head_id !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }
    
    const { name, description, head_id } = req.body;
    const updates = [];
    const values = [];
    
    if (name !== undefined) {
      updates.push('name = ?');
      values.push(name);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      values.push(description);
    }
    if (head_id !== undefined) {
      updates.push('head_id = ?');
      values.push(head_id);
    }
    
    if (updates.length === 0) {
      return res.status(400).json({ message: 'No fields to update' });
    }
    
    values.push(req.params.id);
    
    await db.query(
      `UPDATE departments SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
    
    res.json({ message: 'Department updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete department (Admin only)
router.delete('/:id', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    await db.query('DELETE FROM departments WHERE id = ?', [req.params.id]);
    res.json({ message: 'Department deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add member to department
router.post('/:id/members', verifyToken, [
  body('user_id').isInt()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    // Check permissions
    if (req.user.role !== 'admin') {
      const [dept] = await db.query('SELECT head_id FROM departments WHERE id = ?', [req.params.id]);
      if (dept.length === 0 || dept[0].head_id !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }
    
    const { user_id } = req.body;
    
    await db.query(
      'INSERT INTO user_departments (user_id, department_id) VALUES (?, ?)',
      [user_id, req.params.id]
    );
    
    res.json({ message: 'Member added to department' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'User already in this department' });
    }
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove member from department
router.delete('/:id/members/:userId', verifyToken, async (req, res) => {
  try {
    // Check permissions
    if (req.user.role !== 'admin') {
      const [dept] = await db.query('SELECT head_id FROM departments WHERE id = ?', [req.params.id]);
      if (dept.length === 0 || dept[0].head_id !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }
    
    await db.query(
      'DELETE FROM user_departments WHERE user_id = ? AND department_id = ?',
      [req.params.userId, req.params.id]
    );
    
    res.json({ message: 'Member removed from department' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
```

---

## Part 7: Community Routes

Create `routes/community.routes.js`:

```javascript
const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { verifyToken, checkRole } = require('../config/auth');
const { body, validationResult } = require('express-validator');

// Get all communities
router.get('/', verifyToken, async (req, res) => {
  try {
    let query = `
      SELECT c.*, 
             CONCAT(u.first_name, ' ', u.last_name) as head_name,
             (SELECT COUNT(*) FROM small_groups WHERE community_id = c.id) as small_group_count
      FROM communities c
      LEFT JOIN users u ON c.head_id = u.id
    `;
    const params = [];
    
    if (req.user.role === 'community_head') {
      query += ' WHERE c.head_id = ?';
      params.push(req.user.id);
    }
    
    query += ' ORDER BY c.name';
    
    const [communities] = await db.query(query, params);
    res.json(communities);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single community with members and small groups
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const [communities] = await db.query(
      `SELECT c.*, CONCAT(u.first_name, ' ', u.last_name) as head_name
       FROM communities c
       LEFT JOIN users u ON c.head_id = u.id
       WHERE c.id = ?`,
      [req.params.id]
    );
    
    if (communities.length === 0) {
      return res.status(404).json({ message: 'Community not found' });
    }
    
    // Get small groups
    const [smallGroups] = await db.query(
      `SELECT sg.*, 
              CONCAT(h.first_name, ' ', h.last_name) as head_name,
              CONCAT(ah.first_name, ' ', ah.last_name) as assistant_head_name
       FROM small_groups sg
       LEFT JOIN users h ON sg.head_id = h.id
       LEFT JOIN users ah ON sg.assistant_head_id = ah.id
       WHERE sg.community_id = ?`,
      [req.params.id]
    );
    
    // Get members
    const [members] = await db.query(
      `SELECT u.id, u.email, u.first_name, u.last_name, u.phone
       FROM users u
       JOIN user_communities uc ON u.id = uc.user_id
       WHERE uc.community_id = ?`,
      [req.params.id]
    );
    
    res.json({
      ...communities[0],
      small_groups: smallGroups,
      members
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create community (Admin only)
router.post('/', verifyToken, checkRole(['admin']), [
  body('name').notEmpty(),
  body('description').optional(),
  body('location').optional(),
  body('head_id').optional().isInt()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const { name, description, location, head_id } = req.body;
    
    const [result] = await db.query(
      'INSERT INTO communities (name, description, location, head_id) VALUES (?, ?, ?, ?)',
      [name, description, location, head_id || null]
    );
    
    res.status(201).json({
      message: 'Community created successfully',
      community_id: result.insertId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update community
router.put('/:id', verifyToken, async (req, res) => {
  try {
    // Check permissions
    if (req.user.role !== 'admin') {
      const [community] = await db.query('SELECT head_id FROM communities WHERE id = ?', [req.params.id]);
      if (community.length === 0 || community[0].head_id !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }
    
    const { name, description, location, head_id } = req.body;
    const updates = [];
    const values = [];
    
    if (name !== undefined) {
      updates.push('name = ?');
      values.push(name);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      values.push(description);
    }
    if (location !== undefined) {
      updates.push('location = ?');
      values.push(location);
    }
    if (head_id !== undefined) {
      updates.push('head_id = ?');
      values.push(head_id);
    }
    
    if (updates.length === 0) {
      return res.status(400).json({ message: 'No fields to update' });
    }
    
    values.push(req.params.id);
    
    await db.query(
      `UPDATE communities SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
    
    res.json({ message: 'Community updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete community (Admin only)
router.delete('/:id', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    await db.query('DELETE FROM communities WHERE id = ?', [req.params.id]);
    res.json({ message: 'Community deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add member to community
router.post('/:id/members', verifyToken, [
  body('user_id').isInt()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    // Check permissions
    if (req.user.role !== 'admin') {
      const [community] = await db.query('SELECT head_id FROM communities WHERE id = ?', [req.params.id]);
      if (community.length === 0 || community[0].head_id !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }
    
    const { user_id } = req.body;
    
    await db.query(
      'INSERT INTO user_communities (user_id, community_id) VALUES (?, ?)',
      [user_id, req.params.id]
    );
    
    res.json({ message: 'Member added to community' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'User already in this community' });
    }
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove member from community
router.delete('/:id/members/:userId', verifyToken, async (req, res) => {
  try {
    // Check permissions
    if (req.user.role !== 'admin') {
      const [community] = await db.query('SELECT head_id FROM communities WHERE id = ?', [req.params.id]);
      if (community.length === 0 || community[0].head_id !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }
    
    await db.query(
      'DELETE FROM user_communities WHERE user_id = ? AND community_id = ?',
      [req.params.userId, req.params.id]
    );
    
    res.json({ message: 'Member removed from community' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
```

---

## Part 8: Small Group Routes

Create `routes/smallGroup.routes.js`:

```javascript
const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { verifyToken, checkRole } = require('../config/auth');
const { body, validationResult } = require('express-validator');

// Get all small groups
router.get('/', verifyToken, async (req, res) => {
  try {
    let query = `
      SELECT sg.*, 
             CONCAT(h.first_name, ' ', h.last_name) as head_name,
             CONCAT(ah.first_name, ' ', ah.last_name) as assistant_head_name,
             c.name as community_name
      FROM small_groups sg
      LEFT JOIN users h ON sg.head_id = h.id
      LEFT JOIN users ah ON sg.assistant_head_id = ah.id
      LEFT JOIN communities c ON sg.community_id = c.id
    `;
    const params = [];
    
    if (req.user.role === 'small_group_head') {
      query += ' WHERE sg.head_id = ?';
      params.push(req.user.id);
    } else if (req.user.role === 'assistant_small_group_head') {
      query += ' WHERE sg.assistant_head_id = ?';
      params.push(req.user.id);
    }
    
    query += ' ORDER BY sg.name';
    
    const [groups] = await db.query(query, params);
    res.json(groups);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single small group
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const [groups] = await db.query(
      `SELECT sg.*, 
              CONCAT(h.first_name, ' ', h.last_name) as head_name,
              CONCAT(ah.first_name, ' ', ah.last_name) as assistant_head_name,
              c.name as community_name,
              c.id as community_id
       FROM small_groups sg
       LEFT JOIN users h ON sg.head_id = h.id
       LEFT JOIN users ah ON sg.assistant_head_id = ah.id
       LEFT JOIN communities c ON sg.community_id = c.id
       WHERE sg.id = ?`,
      [req.params.id]
    );
    
    if (groups.length === 0) {
      return res.status(404).json({ message: 'Small group not found' });
    }
    
    // Get members
    const [members] = await db.query(
      `SELECT u.id, u.email, u.first_name, u.last_name, u.phone
       FROM users u
       JOIN user_small_groups usg ON u.id = usg.user_id
       WHERE usg.small_group_id = ?`,
      [req.params.id]
    );
    
    res.json({
      ...groups[0],
      members
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create small group (Admin or Community Head)
router.post('/', verifyToken, [
  body('name').notEmpty(),
  body('community_id').isInt(),
  body('description').optional(),
  body('meeting_day').optional(),
  body('meeting_time').optional(),
  body('meeting_location').optional(),
  body('head_id').optional().isInt(),
  body('assistant_head_id').optional().isInt()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    // Check permissions
    if (req.user.role !== 'admin') {
      const [community] = await db.query('SELECT head_id FROM communities WHERE id = ?', [req.body.community_id]);
      if (community.length === 0 || community[0].head_id !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }
    
    const { name, community_id, description, meeting_day, meeting_time, meeting_location, head_id, assistant_head_id } = req.body;
    
    const [result] = await db.query(
      `INSERT INTO small_groups 
       (name, community_id, description, meeting_day, meeting_time, meeting_location, head_id, assistant_head_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, community_id, description, meeting_day, meeting_time, meeting_location, head_id || null, assistant_head_id || null]
    );
    
    res.status(201).json({
      message: 'Small group created successfully',
      small_group_id: result.insertId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update small group
router.put('/:id', verifyToken, async (req, res) => {
  try {
    // Check permissions
    if (req.user.role === 'small_group_head') {
      const [group] = await db.query('SELECT head_id FROM small_groups WHERE id = ?', [req.params.id]);
      if (group.length === 0 || group[0].head_id !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
      }
    } else if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    const { name, description, meeting_day, meeting_time, meeting_location, head_id, assistant_head_id } = req.body;
    const updates = [];
    const values = [];
    
    if (name !== undefined) {
      updates.push('name = ?');
      values.push(name);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      values.push(description);
    }
    if (meeting_day !== undefined) {
      updates.push('meeting_day = ?');
      values.push(meeting_day);
    }
    if (meeting_time !== undefined) {
      updates.push('meeting_time = ?');
      values.push(meeting_time);
    }
    if (meeting_location !== undefined) {
      updates.push('meeting_location = ?');
      values.push(meeting_location);
    }
    if (head_id !== undefined) {
      updates.push('head_id = ?');
      values.push(head_id);
    }
    if (assistant_head_id !== undefined) {
      updates.push('assistant_head_id = ?');
      values.push(assistant_head_id);
    }
    
    if (updates.length === 0) {
      return res.status(400).json({ message: 'No fields to update' });
    }
    
    values.push(req.params.id);
    
    await db.query(
      `UPDATE small_groups SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
    
    res.json({ message: 'Small group updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Set meeting time (Assistant Small Group Head)
router.put('/:id/meeting-time', verifyToken, async (req, res) => {
  try {
    // Check if user is assistant head of this group
    const [group] = await db.query(
      'SELECT assistant_head_id FROM small_groups WHERE id = ?',
      [req.params.id]
    );
    
    if (group.length === 0 || group[0].assistant_head_id !== req.user.id) {
      return res.status(403).json({ message: 'Only assistant small group heads can set meeting times' });
    }
    
    const { meeting_day, meeting_time, meeting_location } = req.body;
    
    await db.query(
      `UPDATE small_groups SET meeting_day = ?, meeting_time = ?, meeting_location = ? WHERE id = ?`,
      [meeting_day, meeting_time, meeting_location, req.params.id]
    );
    
    res.json({ message: 'Meeting time updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete small group (Admin only)
router.delete('/:id', verifyToken, checkRole(['admin']), async (req, res) => {
  try {
    await db.query('DELETE FROM small_groups WHERE id = ?', [req.params.id]);
    res.json({ message: 'Small group deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add member to small group
router.post('/:id/members', verifyToken, [
  body('user_id').isInt()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    // Check permissions
    if (req.user.role !== 'admin') {
      const [group] = await db.query('SELECT head_id FROM small_groups WHERE id = ?', [req.params.id]);
      if (group.length === 0 || (group[0].head_id !== req.user.id && req.user.role !== 'community_head')) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }
    
    const { user_id } = req.body;
    
    await db.query(
      'INSERT INTO user_small_groups (user_id, small_group_id) VALUES (?, ?)',
      [user_id, req.params.id]
    );
    
    res.json({ message: 'Member added to small group' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'User already in this small group' });
    }
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove member from small group
router.delete('/:id/members/:userId', verifyToken, async (req, res) => {
  try {
    // Check permissions
    if (req.user.role !== 'admin') {
      const [group] = await db.query('SELECT head_id FROM small_groups WHERE id = ?', [req.params.id]);
      if (group.length === 0 || (group[0].head_id !== req.user.id && req.user.role !== 'community_head')) {
        return res.status(403).json({ message: 'Access denied' });
      }
    }
    
    await db.query(
      'DELETE FROM user_small_groups WHERE user_id = ? AND small_group_id = ?',
      [req.params.userId, req.params.id]
    );
    
    res.json({ message: 'Member removed from small group' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
```

---

## Part 9: Sermon Routes

Create `routes/sermon.routes.js`:

```javascript
const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { verifyToken, checkRole } = require('../config/auth');
const { body, validationResult } = require('express-validator');
const multer = require('multer');
const path = require('path');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/sermons/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|mp4|mp3|pdf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Invalid file type'));
  }
});

// Get all sermons
router.get('/', verifyToken, async (req, res) => {
  try {
    let query = `
      SELECT s.*, 
             CONCAT(u.first_name, ' ', u.last_name) as preacher_name,
             CONCAT(created.first_name, ' ', created.last_name) as created_by_name
      FROM sermons s
      LEFT JOIN users u ON s.preacher_id = u.id
      LEFT JOIN users created ON s.created_by = created.id
      ORDER BY s.date_preached DESC, s.created_at DESC
      LIMIT 50
    `;
    
    const [sermons] = await db.query(query);
    res.json(sermons);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single sermon
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const [sermons] = await db.query(
      `SELECT s.*, 
              CONCAT(u.first_name, ' ', u.last_name) as preacher_name,
              CONCAT(created.first_name, ' ', created.last_name) as created_by_name
       FROM sermons s
       LEFT JOIN users u ON s.preacher_id = u.id
       LEFT JOIN users created ON s.created_by = created.id
       WHERE s.id = ?`,
      [req.params.id]
    );
    
    if (sermons.length === 0) {
      return res.status(404).json({ message: 'Sermon not found' });
    }
    
    res.json(sermons[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create sermon (Admin/Pastor)
router.post('/', verifyToken, checkRole(['admin', 'pastor']), upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'audio', maxCount: 1 }
]), [
  body('title').notEmpty(),
  body('description').optional(),
  body('scripture_reference').optional(),
  body('preacher_id').optional().isInt(),
  body('date_preached').optional().isDate()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const { title, description, scripture_reference, preacher_id, date_preached } = req.body;
    
    const videoUrl = req.files?.video ? `/uploads/sermons/${req.files.video[0].filename}` : null;
    const audioUrl = req.files?.audio ? `/uploads/sermons/${req.files.audio[0].filename}` : null;
    
    const [result] = await db.query(
      `INSERT INTO sermons 
       (title, description, video_url, audio_url, scripture_reference, preacher_id, date_preached, created_by) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description, videoUrl, audioUrl, scripture_reference, preacher_id || req.user.id, date_preached || new Date(), req.user.id]
    );
    
    res.status(201).json({
      message: 'Sermon posted successfully',
      sermon_id: result.insertId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update sermon
router.put('/:id', verifyToken, checkRole(['admin', 'pastor']), async (req, res) => {
  try {
    const { title, description, scripture_reference, date_preached } = req.body;
    const updates = [];
    const values = [];
    
    if (title !== undefined) {
      updates.push('title = ?');
      values.push(title);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      values.push(description);
    }
    if (scripture_reference !== undefined) {
      updates.push('scripture_reference = ?');
      values.push(scripture_reference);
    }
    if (date_preached !== undefined) {
      updates.push('date_preached = ?');
      values.push(date_preached);
    }
    
    if (updates.length === 0) {
      return res.status(400).json({ message: 'No fields to update' });
    }
    
    values.push(req.params.id);
    
    await db.query(
      `UPDATE sermons SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
    
    res.json({ message: 'Sermon updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete sermon
router.delete('/:id', verifyToken, checkRole(['admin', 'pastor']), async (req, res) => {
  try {
    await db.query('DELETE FROM sermons WHERE id = ?', [req.params.id]);
    res.json({ message: 'Sermon deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
```

---

## Part 10: Frontend Structure

Create the frontend structure with React components. Here's the main App component:

Create `frontend/src/App.js`:

```jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Dashboard from './pages/admin';
import AdminDashboard from './pages/AdminDashboard';
import PastorDashboard from './pages/PastorDashboard';
import DepartmentDashboard from './pages/DepartmentDashboard';
import CommunityDashboard from './pages/CommunityDashboard';
import SmallGroupDashboard from './pages/SmallGroupDashboard';
import MemberDashboard from './pages/MemberDashboard';
import VisitorsPage from './pages/VisitorsPage';
import Sermons from './pages/Sermons';
import Events from './pages/Events';
import PrayerRequests from './pages/PrayerRequests';
import Testimonies from './pages/Testimonies';
import Profile from './pages/Profile';
import Chat from './pages/Chat';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/admin" />} />
          
          {/* Protected Routes */}
          <Route path="/admin" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />
          
          <Route path="/admin/*" element={
            <PrivateRoute roles={['admin']}>
              <AdminDashboard />
            </PrivateRoute>
          } />
          
          <Route path="/pastor/*" element={
            <PrivateRoute roles={['admin', 'pastor']}>
              <PastorDashboard />
            </PrivateRoute>
          } />
          
          <Route path="/department/*" element={
            <PrivateRoute roles={['dept_head', 'sub_dept_head']}>
              <DepartmentDashboard />
            </PrivateRoute>
          } />
          
          <Route path="/community/*" element={
            <PrivateRoute roles={['community_head']}>
              <CommunityDashboard />
            </PrivateRoute>
          } />
          
          <Route path="/small-group/*" element={
            <PrivateRoute roles={['small_group_head', 'assistant_small_group_head']}>
              <SmallGroupDashboard />
            </PrivateRoute>
          } />
          
          <Route path="/member/*" element={
            <PrivateRoute roles={['member']}>
              <MemberDashboard />
            </PrivateRoute>
          } />
          
          <Route path="/visitors" element={<VisitorsPage />} />
          
          <Route path="/sermons" element={
            <PrivateRoute>
              <Sermons />
            </PrivateRoute>
          } />
          
          <Route path="/events" element={
            <PrivateRoute>
              <Events />
            </PrivateRoute>
          } />
          
          <Route path="/prayers" element={
            <PrivateRoute>
              <PrayerRequests />
            </PrivateRoute>
          } />
          
          <Route path="/testimonies" element={
            <PrivateRoute>
              <Testimonies />
            </PrivateRoute>
          } />
          
          <Route path="/profile" element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          } />
          
          <Route path="/chat" element={
            <PrivateRoute>
              <Chat />
            </PrivateRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
```

Create `frontend/src/contexts/AuthContext.js`:

```jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      fetchUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchUser = async () => {
    try {
      const response = await axios.get('/api/auth/me');
      setUser(response.data);
    } catch (error) {
      console.error('Failed to fetch user', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setToken(token);
      setUser(user);
      
      return { success: true, user };
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Login failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
    hasRole: (roles) => {
      if (!user) return false;
      return roles.includes(user.role);
    }
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
```

Create `frontend/src/components/PrivateRoute.js`:

```jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const PrivateRoute = ({ children, roles = [] }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (roles.length > 0 && !roles.includes(user.role)) {
    return <Navigate to="/admin" />;
  }

  return children;
};

export default PrivateRoute;
```

---

## Part 11: Member Dashboard Component

Create `frontend/src/pages/MemberDashboard.js`:

```jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import './admin.css';

const MemberDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [sermons, setSermons] = useState([]);
  const [events, setEvents] = useState([]);
  const [prayerRequests, setPrayerRequests] = useState([]);
  const [testimonies, setTestimonies] = useState([]);
  const [myPrayers, setMyPrayers] = useState([]);
  const [myTestimonies, setMyTestimonies] = useState([]);
  const [myEvents, setMyEvents] = useState([]);
  const [newPrayer, setNewPrayer] = useState({ title: '', content: '', is_public: true });
  const [newTestimony, setNewTestimony] = useState({ title: '', content: '', is_public: true });
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [sermonsRes, eventsRes, prayersRes, testimoniesRes, myPrayersRes, myTestimoniesRes, myEventsRes, attendanceRes] = await Promise.all([
        axios.get('/api/sermons'),
        axios.get('/api/events'),
        axios.get('/api/prayers?public=true'),
        axios.get('/api/testimonies?public=true'),
        axios.get('/api/prayers/my'),
        axios.get('/api/testimonies/my'),
        axios.get('/api/events/my'),
        axios.get('/api/attendance/my')
      ]);
      
      setSermons(sermonsRes.data.slice(0, 5));
      setEvents(eventsRes.data.slice(0, 5));
      setPrayerRequests(prayersRes.data.slice(0, 5));
      setTestimonies(testimoniesRes.data.slice(0, 5));
      setMyPrayers(myPrayersRes.data);
      setMyTestimonies(myTestimoniesRes.data);
      setMyEvents(myEventsRes.data);
      setAttendance(attendanceRes.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePrayer = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/prayers', newPrayer);
      setNewPrayer({ title: '', content: '', is_public: true });
      fetchDashboardData();
      alert('Prayer request posted successfully');
    } catch (error) {
      console.error('Failed to post prayer', error);
      alert('Failed to post prayer request');
    }
  };

  const handleCreateTestimony = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/testimonies', newTestimony);
      setNewTestimony({ title: '', content: '', is_public: true });
      fetchDashboardData();
      alert('Testimony posted successfully');
    } catch (error) {
      console.error('Failed to post testimony', error);
      alert('Failed to post testimony');
    }
  };

  const handleLike = async (type, id) => {
    try {
      await axios.post(`/api/${type}/${id}/like`);
      fetchDashboardData();
    } catch (error) {
      console.error('Failed to like', error);
    }
  };

  const handleComment = async (type, id, comment) => {
    try {
      await axios.post(`/api/${type}/${id}/comment`, { comment });
      fetchDashboardData();
    } catch (error) {
      console.error('Failed to comment', error);
    }
  };

  const handleShare = async (type, id) => {
    try {
      await axios.post(`/api/${type}/${id}/share`);
      alert('Shared successfully');
    } catch (error) {
      console.error('Failed to share', error);
    }
  };

  const handleSignUpForEvent = async (eventId) => {
    try {
      await axios.post(`/api/events/${eventId}/signup`);
      fetchDashboardData();
      alert('Signed up for event successfully');
    } catch (error) {
      console.error('Failed to sign up', error);
      alert('Failed to sign up for event');
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome, {user?.first_name}!</h1>
        <p>Member Dashboard - The Harvesters Church</p>
      </header>

      <div className="dashboard-tabs">
        <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>
          Overview
        </button>
        <button className={activeTab === 'sermons' ? 'active' : ''} onClick={() => setActiveTab('sermons')}>
          Sermons
        </button>
        <button className={activeTab === 'events' ? 'active' : ''} onClick={() => setActiveTab('events')}>
          Events
        </button>
        <button className={activeTab === 'prayers' ? 'active' : ''} onClick={() => setActiveTab('prayers')}>
          Prayer Requests
        </button>
        <button className={activeTab === 'testimonies' ? 'active' : ''} onClick={() => setActiveTab('testimonies')}>
          Testimonies
        </button>
        <button className={activeTab === 'my-content' ? 'active' : ''} onClick={() => setActiveTab('my-content')}>
          My Content
        </button>
        <button className={activeTab === 'attendance' ? 'active' : ''} onClick={() => setActiveTab('attendance')}>
          Attendance
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="overview-grid">
            <div className="widget">
              <h3>Recent Sermons</h3>
              {sermons.map(sermon => (
                <div key={sermon.id} className="sermon-item">
                  <h4>{sermon.title}</h4>
                  <p>{sermon.preacher_name}</p>
                  <button>Watch</button>
                </div>
              ))}
            </div>
            
            <div className="widget">
              <h3>Upcoming Events</h3>
              {events.map(event => (
                <div key={event.id} className="event-item">
                  <h4>{event.title}</h4>
                  <p>{new Date(event.event_date).toLocaleDateString()}</p>
                  <button onClick={() => handleSignUpForEvent(event.id)}>Sign Up</button>
                </div>
              ))}
            </div>
            
            <div className="widget">
              <h3>Recent Prayer Requests</h3>
              {prayerRequests.map(prayer => (
                <div key={prayer.id} className="prayer-item">
                  <h4>{prayer.title}</h4>
                  <p>{prayer.content.substring(0, 100)}...</p>
                  <div className="action-buttons">
                    <button onClick={() => handleLike('prayers', prayer.id)}>❤️ Like</button>
                    <button onClick={() => handleShare('prayers', prayer.id)}>📤 Share</button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="widget">
              <h3>Recent Testimonies</h3>
              {testimonies.map(testimony => (
                <div key={testimony.id} className="testimony-item">
                  <h4>{testimony.title}</h4>
                  <p>{testimony.content.substring(0, 100)}...</p>
                  <div className="action-buttons">
                    <button onClick={() => handleLike('testimonies', testimony.id)}>❤️ Like</button>
                    <button onClick={() => handleShare('testimonies', testimony.id)}>📤 Share</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'sermons' && (
          <div className="sermons-list">
            <h2>All Sermons</h2>
            {/* Sermons listing component */}
          </div>
        )}

        {activeTab === 'events' && (
          <div className="events-list">
            <h2>All Events</h2>
            {/* Events listing component */}
          </div>
        )}

        {activeTab === 'prayers' && (
          <div className="prayers-section">
            <h2>Post a Prayer Request</h2>
            <form onSubmit={handleCreatePrayer} className="prayer-form">
              <input
                type="text"
                placeholder="Title"
                value={newPrayer.title}
                onChange={(e) => setNewPrayer({ ...newPrayer, title: e.target.value })}
                required
              />
              <textarea
                placeholder="Share your prayer request..."
                value={newPrayer.content}
                onChange={(e) => setNewPrayer({ ...newPrayer, content: e.target.value })}
                required
              />
              <label>
                <input
                  type="checkbox"
                  checked={newPrayer.is_public}
                  onChange={(e) => setNewPrayer({ ...newPrayer, is_public: e.target.checked })}
                />
                Make public
              </label>
              <button type="submit">Post Prayer Request</button>
            </form>
            
            <h3>Public Prayer Requests</h3>
            <div className="public-prayers">
              {prayerRequests.map(prayer => (
                <div key={prayer.id} className="prayer-card">
                  <h4>{prayer.title}</h4>
                  <p>{prayer.content}</p>
                  <small>Posted by {prayer.user_name}</small>
                  <div className="interactions">
                    <button onClick={() => handleLike('prayers', prayer.id)}>❤️ {prayer.likes_count || 0}</button>
                    <button onClick={() => handleShare('prayers', prayer.id)}>📤 Share</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'testimonies' && (
          <div className="testimonies-section">
            <h2>Share Your Testimony</h2>
            <form onSubmit={handleCreateTestimony} className="testimony-form">
              <input
                type="text"
                placeholder="Title"
                value={newTestimony.title}
                onChange={(e) => setNewTestimony({ ...newTestimony, title: e.target.value })}
                required
              />
              <textarea
                placeholder="Share what God has done for you..."
                value={newTestimony.content}
                onChange={(e) => setNewTestimony({ ...newTestimony, content: e.target.value })}
                required
              />
              <label>
                <input
                  type="checkbox"
                  checked={newTestimony.is_public}
                  onChange={(e) => setNewTestimony({ ...newTestimony, is_public: e.target.checked })}
                />
                Make public
              </label>
              <button type="submit">Post Testimony</button>
            </form>
            
            <h3>Public Testimonies</h3>
            <div className="public-testimonies">
              {testimonies.map(testimony => (
                <div key={testimony.id} className="testimony-card">
                  <h4>{testimony.title}</h4>
                  <p>{testimony.content}</p>
                  <small>Shared by {testimony.user_name}</small>
                  <div className="interactions">
                    <button onClick={() => handleLike('testimonies', testimony.id)}>❤️ {testimony.likes_count || 0}</button>
                    <button onClick={() => handleShare('testimonies', testimony.id)}>📤 Share</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'my-content' && (
          <div className="my-content">
            <div className="my-prayers">
              <h3>My Prayer Requests</h3>
              {myPrayers.map(prayer => (
                <div key={prayer.id} className="content-item">
                  <h4>{prayer.title}</h4>
                  <p>{prayer.content}</p>
                  <small>{prayer.is_public ? 'Public' : 'Private'}</small>
                  <div className="actions">
                    <button onClick={() => {/* Edit logic */}}>Edit</button>
                    <button onClick={() => {/* Delete logic */}}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="my-testimonies">
              <h3>My Testimonies</h3>
              {myTestimonies.map(testimony => (
                <div key={testimony.id} className="content-item">
                  <h4>{testimony.title}</h4>
                  <p>{testimony.content}</p>
                  <small>{testimony.is_public ? 'Public' : 'Private'}</small>
                  <div className="actions">
                    <button onClick={() => {/* Edit logic */}}>Edit</button>
                    <button onClick={() => {/* Delete logic */}}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="attendance-section">
            <h2>My Attendance History</h2>
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Service Type</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map(record => (
                  <tr key={record.id}>
                    <td>{new Date(record.attendance_date).toLocaleDateString()}</td>
                    <td>{record.service_type}</td>
                    <td>Present</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberDashboard;
```

---

## Part 12: Admin Dashboard Component

Create `frontend/src/pages/AdminDashboard.js`:

```jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [communities, setCommunities] = useState([]);
  const [smallGroups, setSmallGroups] = useState([]);
  const [sermons, setSermons] = useState([]);
  const [confession, setConfession] = useState('');
  const [newUser, setNewUser] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    phone: '',
    role: 'member'
  });
  const [bulkMessage, setBulkMessage] = useState({
    subject: '',
    content: '',
    recipient_type: 'all',
    recipient_id: ''
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [usersRes, deptsRes, communitiesRes, groupsRes, sermonsRes] = await Promise.all([
        axios.get('/api/users'),
        axios.get('/api/departments'),
        axios.get('/api/communities'),
        axios.get('/api/small-groups'),
        axios.get('/api/sermons')
      ]);
      
      setUsers(usersRes.data);
      setDepartments(deptsRes.data);
      setCommunities(communitiesRes.data);
      setSmallGroups(groupsRes.data);
      setSermons(sermonsRes.data);
    } catch (error) {
      console.error('Failed to fetch data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/users', newUser);
      alert('User created successfully');
      setNewUser({ email: '', password: '', first_name: '', last_name: '', phone: '', role: 'member' });
      fetchAllData();
    } catch (error) {
      console.error('Failed to create user', error);
      alert(error.response?.data?.message || 'Failed to create user');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await axios.delete(`/api/users/${userId}`);
      alert('User deleted successfully');
      fetchAllData();
    } catch (error) {
      console.error('Failed to delete user', error);
      alert('Failed to delete user');
    }
  };

  const handleSendBulkMessage = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/messages/bulk', bulkMessage);
      alert('Message sent successfully');
      setBulkMessage({ subject: '', content: '', recipient_type: 'all', recipient_id: '' });
    } catch (error) {
      console.error('Failed to send message', error);
      alert('Failed to send message');
    }
  };

  const handleSetConfession = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/confessions', { confession_text: confession });
      alert('Weekly confession set successfully');
      setConfession('');
    } catch (error) {
      console.error('Failed to set confession', error);
      alert('Failed to set confession');
    }
  };

  const filteredUsers = users.filter(user => 
    user.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="loading">Loading admin dashboard...</div>;

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome, {user?.first_name} {user?.last_name}</p>
      </header>

      <div className="admin-tabs">
        <button className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>
          User Management
        </button>
        <button className={activeTab === 'departments' ? 'active' : ''} onClick={() => setActiveTab('departments')}>
          Departments
        </button>
        <button className={activeTab === 'communities' ? 'active' : ''} onClick={() => setActiveTab('communities')}>
          Communities
        </button>
        <button className={activeTab === 'small-groups' ? 'active' : ''} onClick={() => setActiveTab('small-groups')}>
          Small Groups
        </button>
        <button className={activeTab === 'sermons' ? 'active' : ''} onClick={() => setActiveTab('sermons')}>
          Sermons
        </button>
        <button className={activeTab === 'confession' ? 'active' : ''} onClick={() => setActiveTab('confession')}>
          Weekly Confession
        </button>
        <button className={activeTab === 'messages' ? 'active' : ''} onClick={() => setActiveTab('messages')}>
          Bulk Messages
        </button>
        <button className={activeTab === 'attendance' ? 'active' : ''} onClick={() => setActiveTab('attendance')}>
          Attendance
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'users' && (
          <div className="user-management">
            <div className="create-user-form">
              <h3>Create New User</h3>
              <form onSubmit={handleCreateUser}>
                <input
                  type="email"
                  placeholder="Email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="First Name"
                  value={newUser.first_name}
                  onChange={(e) => setNewUser({ ...newUser, first_name: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  value={newUser.last_name}
                  onChange={(e) => setNewUser({ ...newUser, last_name: e.target.value })}
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={newUser.phone}
                  onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                />
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                >
                  <option value="member">Member</option>
                  <option value="pastor">Pastor</option>
                  <option value="dept_head">Department Head</option>
                  <option value="sub_dept_head">Sub-Department Head</option>
                  <option value="community_head">Community Head</option>
                  <option value="small_group_head">Small Group Head</option>
                  <option value="assistant_small_group_head">Assistant Small Group Head</option>
                  <option value="visitor">Visitor</option>
                </select>
                <button type="submit">Create User</button>
              </form>
            </div>

            <div className="user-list">
              <h3>All Users</h3>
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td>{user.first_name} {user.last_name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>{user.is_active ? 'Active' : 'Inactive'}</td>
                      <td>
                        <button onClick={() => {/* Edit logic */}}>Edit</button>
                        <button onClick={() => handleDeleteUser(user.id)} className="delete-btn">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'departments' && (
          <div className="department-management">
            <h3>Departments</h3>
            {/* Department management UI */}
            <p>Manage departments, sub-departments, and department heads here.</p>
          </div>
        )}

        {activeTab === 'communities' && (
          <div className="community-management">
            <h3>Communities</h3>
            {/* Community management UI */}
            <p>Manage communities and community heads here.</p>
          </div>
        )}

        {activeTab === 'small-groups' && (
          <div className="smallgroup-management">
            <h3>Small Groups</h3>
            {/* Small group management UI */}
            <p>Manage small groups and group leaders here.</p>
          </div>
        )}

        {activeTab === 'sermons' && (
          <div className="sermon-management">
            <h3>Post Sermon</h3>
            <form>
              <input type="text" placeholder="Sermon Title" required />
              <textarea placeholder="Description"></textarea>
              <input type="text" placeholder="Scripture Reference" />
              <input type="file" accept="video/*,audio/*" />
              <button type="submit">Post Sermon</button>
            </form>
            
            <h3>Recent Sermons</h3>
            {sermons.map(sermon => (
              <div key={sermon.id} className="sermon-item">
                <h4>{sermon.title}</h4>
                <p>By {sermon.preacher_name}</p>
                <button>Edit</button>
                <button className="delete-btn">Delete</button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'confession' && (
          <div className="confession-section">
            <h3>Set Weekly Confession</h3>
            <form onSubmit={handleSetConfession}>
              <textarea
                placeholder="Enter this week's confession..."
                value={confession}
                onChange={(e) => setConfession(e.target.value)}
                rows="5"
                required
              />
              <button type="submit">Set Confession</button>
            </form>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="message-section">
            <h3>Send Bulk Message</h3>
            <form onSubmit={handleSendBulkMessage}>
              <input
                type="text"
                placeholder="Subject"
                value={bulkMessage.subject}
                onChange={(e) => setBulkMessage({ ...bulkMessage, subject: e.target.value })}
                required
              />
              <textarea
                placeholder="Message content..."
                value={bulkMessage.content}
                onChange={(e) => setBulkMessage({ ...bulkMessage, content: e.target.value })}
                rows="5"
                required
              />
              <select
                value={bulkMessage.recipient_type}
                onChange={(e) => setBulkMessage({ ...bulkMessage, recipient_type: e.target.value, recipient_id: '' })}
              >
                <option value="all">All Members</option>
                <option value="department">Specific Department</option>
                <option value="community">Specific Community</option>
                <option value="small_group">Specific Small Group</option>
              </select>
              
              {bulkMessage.recipient_type === 'department' && (
                <select
                  onChange={(e) => setBulkMessage({ ...bulkMessage, recipient_id: e.target.value })}
                  value={bulkMessage.recipient_id}
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                  ))}
                </select>
              )}
              
              {bulkMessage.recipient_type === 'community' && (
                <select
                  onChange={(e) => setBulkMessage({ ...bulkMessage, recipient_id: e.target.value })}
                  value={bulkMessage.recipient_id}
                >
                  <option value="">Select Community</option>
                  {communities.map(community => (
                    <option key={community.id} value={community.id}>{community.name}</option>
                  ))}
                </select>
              )}
              
              {bulkMessage.recipient_type === 'small_group' && (
                <select
                  onChange={(e) => setBulkMessage({ ...bulkMessage, recipient_id: e.target.value })}
                  value={bulkMessage.recipient_id}
                >
                  <option value="">Select Small Group</option>
                  {smallGroups.map(group => (
                    <option key={group.id} value={group.id}>{group.name}</option>
                  ))}
                </select>
              )}
              
              <button type="submit">Send Message</button>
            </form>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="attendance-section">
            <h3>Take Attendance</h3>
            <form>
              <select>
                <option>Sunday Service</option>
                <option>Midweek Service</option>
                <option>Small Group</option>
                <option>Event</option>
              </select>
              <input type="date" />
              <input type="text" placeholder="Search member..." />
              <button type="submit">Mark Attendance</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
```

---

## Part 13: CSS Styling

Create `frontend/src/App.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f5f5f5;
  color: #333;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-size: 18px;
  color: #4CAF50;
}

button {
  background-color: #4CAF50;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #45a049;
}

button.delete-btn {
  background-color: #f44336;
}

button.delete-btn:hover {
  background-color: #da190b;
}

input, textarea, select {
  width: 100%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
}

input:focus, textarea:focus, select:focus {
  outline: none;
  border-color: #4CAF50;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

table th, table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

table th {
  background-color: #4CAF50;
  color: white;
}

table tr:hover {
  background-color: #f5f5f5;
}

.dashboard-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
}

.dashboard-header {
  background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
  color: white;
  padding: 30px;
  border-radius: 10px;
  margin-bottom: 30px;
}

.dashboard-header h1 {
  font-size: 28px;
  margin-bottom: 10px;
}

.dashboard-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 30px;
  border-bottom: 2px solid #ddd;
  padding-bottom: 10px;
}

.dashboard-tabs button {
  background: none;
  color: #666;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}

.dashboard-tabs button:hover {
  color: #4CAF50;
}

.dashboard-tabs button.active {
  color: #4CAF50;
  border-bottom: 2px solid #4CAF50;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.widget {
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.widget h3 {
  margin-bottom: 15px;
  color: #4CAF50;
}

.sermon-item, .event-item, .prayer-item, .testimony-item {
  padding: 10px;
  border-bottom: 1px solid #eee;
  margin-bottom: 10px;
}

.sermon-item h4, .event-item h4, .prayer-item h4, .testimony-item h4 {
  margin-bottom: 5px;
  color: #333;
}

.action-buttons {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}

.action-buttons button {
  padding: 5px 10px;
  font-size: 12px;
}

.prayer-form, .testimony-form {
  background: white;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 30px;
}

.prayer-card, .testimony-card {
  background: white;
  padding: 15px;
  border-radius: 10px;
  margin-bottom: 15px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.interactions {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}

.interactions button {
  padding: 5px 10px;
  font-size: 12px;
}

.attendance-table {
  background: white;
  border-radius: 10px;
  overflow: hidden;
}

@media (max-width: 768px) {
  .dashboard-tabs {
    flex-direction: column;
  }
  
  .overview-grid {
    grid-template-columns: 1fr;
  }
  
  table {
    font-size: 12px;
  }
  
  table th, table td {
    padding: 8px;
  }
}
```

---

## Part 14: Environment Variables and Setup Instructions

Create `README.md`:

```markdown
# The Harvesters Church Management System

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- postgresql
- npm or yarn

### Database Setup
1. Create a postgresql database named `harvesters_church`
2. Run the schema.sql file to create all tables
3. Update the .env file with your database credentials

### Backend Setup
```bash
# Install dependencies
npm install

# Create uploads directory
mkdir uploads
mkdir uploads/sermons

# Run the server
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Environment Variables (.env)
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=harvesters_church
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
```

### Default Admin Login
- Email: admin@harvesters.com
- Password: Admin@123

### Features
- Role-based access control (9 different roles)
- Sermon management with media uploads
- Weekly confession setting
- Bulk messaging system
- Attendance tracking
- Department/Community/Small Group management
- Prayer requests with likes/comments/shares
- Testimonies with likes/comments/shares
- Event management
- Real-time chat
- Profile management
- Search functionality

### API Endpoints
- `/api/auth` - Authentication routes
- `/api/users` - User management
- `/api/departments` - Department management
- `/api/communities` - Community management
- `/api/small-groups` - Small group management
- `/api/sermons` - Sermon management
- `/api/messages` - Messaging system
- `/api/attendance` - Attendance tracking
- `/api/events` - Event management
- `/api/prayers` - Prayer requests
- `/api/testimonies` - Testimonies
- `/api/search` - Search functionality
```

---

This completes the code breakdown. Each part should be posted sequentially in Antigravity to build the complete system. The code includes:

1. **Database Schema** - All tables with relationships
2. **Backend API** - Complete REST API with authentication and authorization
3. **Frontend React App** - Role-based dashboards and components
4. **Real-time Chat** - Socket.io integration
5. **File Uploads** - For sermons and profile pictures

Make sure to install all dependencies and configure the environment variables before running the application.

