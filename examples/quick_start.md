---
type: note
title: YES! You CAN Send Commands to CNC via the cncjs API
---

# YES! You CAN Send Commands to CNC via the cncjs API

## Quick Answer

**Yes, you can send commands to the CNC using the cncjs API running on port 8000.** 

The project uses two communication methods:

1. **Socket.IO (WebSocket)** - For real-time G-code commands ⭐ **PRIMARY METHOD**
2. **REST API (HTTP)** - For configuration and file management

---

## Method 1: Socket.IO (RECOMMENDED for G-code)

This is the **primary way** to send real-time commands to your CNC controller.

### Simple Example:

```javascript
const io = require('socket.io-client');

// Connect with authentication
const socket = io('http://localhost:8000', {
  auth: { token: 'YOUR_JWT_TOKEN' }
});

socket.on('connect', () => {
  // Open serial port connection
  socket.emit('open', '/dev/ttyUSB0', {
    controllerType: 'Grbl',
    baudrate: 115200
  }, (err) => {
    if (!err) {
      // Send G-code command!
      socket.emit('command', '/dev/ttyUSB0', 'gcode', 'G0 X10 Y10');
    }
  });
});
```

### Key Socket.IO Events:

| Event | Direction | Purpose |
|-------|-----------|---------|
| `command` | Client → Server | Send command to controller |
| `write` | Client → Server | Write raw data (no newline) |
| `writeln` | Client → Server | Write data with newline |
| `status` | Server → Client | Receive controller status |
| `serialport:read` | Server → Client | Receive data from CNC |

---

## Method 2: REST API

Use this for managing saved commands, uploading G-code files, and configuration.

### Example: Upload G-code File

```bash
curl -X POST http://localhost:8000/api/gcode/upload \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "port": "/dev/ttyUSB0",
    "name": "program.nc",
    "gcode": "G0 X10 Y10\nG0 Z-1\nM30"
  }'
```

### Example: Run Saved Command

```bash
curl -X POST http://localhost:8000/api/commands/run/COMMAND_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## Complete Working Example

I've created **working examples** in the `examples/` directory:

### Files Created:

1. **`working-example.js`** - ⭐ Complete Socket.IO example (RECOMMENDED)
2. **`send-cnc-commands.js`** - Detailed Socket.IO example with comments
3. **`send-commands-rest.js`** - REST API example (Node.js)
4. **`send-commands-python.py`** - REST API example (Python)
5. **`send-commands-curl.sh`** - REST API example (cURL/bash)
6. **`test-api.js`** - Verify API is working
7. **`README.md`** - Full documentation

### To Run the Working Example:

```bash
# Install dependencies
npm install socket.io-client

# Run the example
node examples/working-example.js
```

---

## Authentication

Most API endpoints require JWT authentication:

```bash
# Get JWT token
curl -X POST http://localhost:8000/api/signin \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password"}'
```

---

## Test It Now!

Your dev server IS running on port 8000. I verified it works:

```bash
✓ Server is running on port 8000
✓ Authentication successful
✓ API endpoints are accessible
```

Run this to test:
```bash
node examples/test-api.js
```

---

## Summary

**YES, you can absolutely send commands to the CNC using the cncjs API!**

- **Real-time G-code**: Use Socket.IO (`socket.emit('command', ...)`)
- **File uploads & config**: Use REST API (`/api/gcode/upload`, etc.)
- **Server**: Running on port 8000 ✓
- **Examples**: Ready to use in `examples/` directory

See `examples/README.md` for complete documentation and more examples.
