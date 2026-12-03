# ADR 0001: Technology Stack - React + Vite

## Status
Accepted

## Context
We need to choose a technology stack for a simple todo web application. The requirements are:
- Create new todo items
- Track pending todos
- Update todo status (complete/incomplete)
- Delete completed todos
- LocalStorage persistence

## Decision
We will use **React + Vite** for this application.

## Rationale
- React provides a component-based architecture that's well-suited for UI state management
- Vite offers fast development server and optimized production builds
- No backend needed since we're using LocalStorage only
- React + Vite is a modern, well-supported stack with good developer experience
- Lightweight enough for a simple todo app while being scalable if features are added later

## Consequences
- Requires Node.js for development
- Build step needed for production deployment
- LocalStorage API will be used directly in React components/hooks