# Glossary

This file defines the domain vocabulary for this project.

*This file is managed by the engineering skills. Terms are added lazily during `/grill-with-docs` and `/improve-codebase-architecture` sessions.*

## Todo
A single task item that a user wants to track. Has a unique identifier, text content, completion status, and creation timestamp.

## TodoList
A collection of Todo items belonging to a single user session. Persisted to LocalStorage.

## PendingTodo
A Todo whose `completed` status is `false`. These are the active tasks the user still needs to do.

## CompletedTodo
A Todo whose `completed` status is `true`. These are tasks the user has finished.

## LocalStorage
Browser-provided key-value storage that persists across sessions. Used as the sole persistence mechanism for this application.