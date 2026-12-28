'use strict';

/**
 * Small helpers for enforcing session/room revocation on live sockets.
 * Socket.IO keeps its own registry in io.sockets.sockets; these helpers walk
 * that registry so route handlers do not need access to connection internals.
 */
function forEachUserSocket(io, userId, fn) {
  if (!io || !io.sockets || !io.sockets.sockets || !userId) return;
  for (const socket of io.sockets.sockets.values()) {
    if (socket.user && socket.user.id === userId) fn(socket);
  }
}

function disconnectUserSockets(io, userId) {
  forEachUserSocket(io, userId, (socket) => socket.disconnect(true));
}

function leaveConversationSockets(io, userId, conversationId) {
  forEachUserSocket(io, userId, (socket) => socket.leave(conversationId));
}

module.exports = { disconnectUserSockets, leaveConversationSockets };
