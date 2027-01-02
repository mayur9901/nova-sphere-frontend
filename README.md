# Nova Sphere

A real-time chat application with private and
group conversations, file sharing, user profiles, and secure
authentication.

[Live Demo](https://nova-sphere-nine.vercel.app/)

## Contents

-   [Overview](#overview)
-   [Technology Stack](#technology-stack)
-   [Features](#features)
-   [Architecture](#architecture)
-   [Repositories](#repositories)
-   [Future Improvements](#future-improvements)

## Overview

Nova Sphere is a web-based communication application built with Next.js
and Express.js. It supports one-to-one and group conversations,
real-time message delivery, file attachments, account management, and
authentication using access and refresh tokens.

The project is organized into two separate repositories:

-   **Frontend:** Next.js application responsible for the user interface
    and client-side interactions.
-   **Backend:** Express.js API responsible for authentication,
    application logic, database operations, file handling, and real-time
    communication.

## Technology Stack

### Frontend

-  Next.js: React framework and application routing
-  TypeScript: Static typing
-  Tailwind CSS: Styling
-  shadcn/ui: Reusable UI components
-  React Hook Form: Form state and submission
-  Zod: Schema validation
-  Redux Toolkit: Global application state
-  Redux Persist: Persist selected client state
-  Socket.IO Client: Real-time communication
-  Sonner: Toast notifications

### Backend

-  Node.js: JavaScript runtime
-  Express.js: HTTP API framework
-  TypeScript: Static typing
-  PostgreSQL: Relational database
-  Prisma ORM: Database access and migrations
-  Redis: OTP, session, and temporary data storage
-  Socket.IO: Real-time messaging and events
-  Cloudinary: Avatar and message-file storage
-  JSON Web Token (JWT): Access-token authentication
-  Zod: Request validation
-  Multer: Multipart file uploads
-  bcrypt: Password hashing
-  Brevo email provider: Email delivery for OTP and account flows

## Features

### Authentication and Account Security

-   User signup with email OTP verification.
-   User login and logout.
-   Send and resend email OTP.
-   Forgot-password flow with email OTP verification.
-   Password reset.
-   Access-token and refresh-token authentication.
-   Refresh-token rotation and session management.
-   Cookie-based authentication.
-   Authentication checks for protected API routes and Socket.IO
    connections.
-   Password hashing before storing credentials.
-   OTP expiration and attempt limits.
-   Session invalidation on logout.

### User Management

-   View user profile information.
-   Edit profile details.
-   Upload and update profile avatar.
-   Search for users by name or username.
-   Delete account.
-   Validate user input on both client and server.

### Private Chats

-   One-to-one conversations.
-   Real-time message delivery.
-   Text messages and file attachments.
-   Online/offline presence and last-seen information.
-   Chat actions such as clearing or deleting a conversation, according
    to the available permissions.

### Group Chats

-   Create group conversations.
-   Add members to a group.
-   Leave a group.
-   Remove members.
-   Assign and update member roles.
-   Edit group name and avatar.
-   Delete a group.
-   Real-time group message delivery.
-   Permission checks for group administration actions.

### Messages and File Sharing

-   Send and receive text messages.
-   Share multiple file attachments in a message, subject to configured
    limits.
-   Upload and retrieve attachments through Cloudinary.
-   Store attachment metadata, including file name, MIME type, size, and
    storage reference.
-   Message actions such as delete and other supported
    message-management operations.
-   Read receipts and unread counts.
-   Real-time updates through Socket.IO.

### Real-Time Communication

-   Socket.IO connection authenticated using the application's session.
-   User-specific and chat-specific rooms.
-   Real-time message events.
-   Group membership and group information updates.
-   Presence updates.
-   Reconnection and API-based synchronization for missed updates.

## Database Design

![Database Design](public/assets/images/db-design.png)

## Repositories

The frontend and backend are maintained separately.

Frontend: [Frontend Repo](https://github.com/mayur9901/nova-sphere-frontend)

Backend: [Backend Repo](https://github.com/mayur9901/nova-sphere-backend)

## Future Improvements

Potential improvements include:

-   End-to-end encryption for private and group conversations.
-   Voice and video calling.
-   Push notifications.
-   Better attachment lifecycle management and automatic cleanup.
-   Monitoring, structured logging, and error tracking.
