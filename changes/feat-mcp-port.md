### Added

- **WireCat Desktop reads the MCP port from wordpress itself.** The manifest (`wordpress --wcat-describe`) now names
  the fixed MCP port 8756. Desktop reads it from the tool and keeps its own list only as a fallback. Built on cli-base
  1.2.0.
