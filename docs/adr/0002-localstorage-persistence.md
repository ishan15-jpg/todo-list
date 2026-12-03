# ADR 0002: Persistence Strategy - LocalStorage Only

## Status
Accepted

## Context
We need to decide how to persist todo data. The requirements specify basic CRUD operations with no mention of multi-device sync or user accounts.

## Decision
We will use **LocalStorage only** for persistence. No backend server or database.

## Rationale
- Simplest possible persistence for a single-user, single-browser todo app
- No server infrastructure required
- Works offline by default
- Zero configuration or deployment complexity
- Data persists across browser sessions
- Sufficient for the stated requirements

## Consequences
- Data is tied to a specific browser on a specific device
- No multi-device sync capability
- No user accounts or authentication
- Storage limited to browser's LocalStorage quota (~5-10MB)
- Data can be cleared by user clearing browser data