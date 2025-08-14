# Tauri Passkey Demo

This is a demo Tauri application showcasing how to integrate and use the [`tauri-plugin-macos-passkey`](https://github.com/yminghua/tauri-plugin-macos-passkey) plugin to call macOS Passkey registration and login APIs in a Tauri app.

## Demo

https://drive.google.com/file/d/1CrdELW3iZIYoJrGzsNDXUIeRGzjMVM21/view?usp=sharing

## Install

Run the following command in your project directory:

```bash
cargo add tauri-plugin-macos-passkey
```

Or add this line to your project's `Cargo.toml`:

```toml
tauri-plugin-macos-passkey = "0.1.0"
```

## Usage

### Enable the plugin in `src-tauri/src/lib.rs`

```diff
pub fn run() {
    tauri::Builder::default()
+       .plugin(tauri_plugin_macos_passkey::init())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

### Add plugin permission in `src-tauri/capabilities/default.json`

```diff
{
    ...
    "permissions": [
        ...
+       "macos-passkey:default"
    ]
}
```

### Host an AASA file

In order to use macOS Passkey APIs, you must host an Apple App Site Association (AASA) file on a public HTTPS server at:

```text
https://<your-domain>/.well-known/apple-app-site-association
```

Example content:

```json
{
  "webcredentials": {
    "apps": [
      "<team-id>.com.yminghua.tauri-passkey-demo"
    ]
  }
}
```

### Create `Entitlements.plist` under `src-tauri/`

Fill in your own `{team-id}` and `{your-domain}`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN"
 "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>com.apple.application-identifier</key>
    <string>{team-id}.com.yminghua.tauri-passkey-demo</string>
    <key>com.apple.developer.associated-domains</key>
    <array>
        <string>webcredentials:{your-domain}</string>
    </array>
    <key>com.apple.developer.team-identifier</key>
    <string>{team-id}</string>
    <key>com.apple.security.app-sandbox</key>
    <true/>
    <key>com.apple.security.network.client</key>
    <true/>
</dict>
</plist>
```

### Add a Provisioning Profile under `src-tauri/`

The provisioning profile can be issued from your [Apple Developer Account](https://developer.apple.com/account/resources/profiles/list). It must:

- Match the application-identifier
- Include the associated-domains
- Match the Signing Identity (e.g., Developer ID Application)

Example file name: `TauriPasskeyDemo.provisionprofile`

### Update `src-tauri/tauri.conf.json`

```diff
{
  "identifier": "com.yminghua.tauri-passkey-demo",
  ...
  "bundle": {
    ...
+   "macOS": {
+     "entitlements": "./Entitlements.plist",
+     "signingIdentity": "Developer ID Application: Your Name (<team-id>)",
+     "hardenedRuntime": true,
+     "files": {
+       "embedded.provisionprofile": "./TauriPasskeyDemo.provisionprofile"
+     },
+     "minimumSystemVersion": "15.0"
+   }
  }
}
```

### Build & Run

Run the following command to build the app:

```bash
npm run tauri build -- --bundles app
```

Then launch the app:

```bash
open src-tauri/target/release/bundle/macos/tauri-passkey-demo.app
```

### Debug

To view logs related to macOS Passkey API calls from the plugin, run the following command in your terminal:

```bash
log stream --predicate 'subsystem == "com.yminghua.tauri-plugin-macos-passkey"' --info
```

## Calling Plugin APIs in the Frontend

You can call the plugin's commands using Tauri's `invoke` API.

### Register Passkey

```typescript
const result = await invoke("plugin:macos-passkey|register_passkey", {
  domain: "<your-associated-domain>",
  challenge: Array.from(new TextEncoder().encode("register-test-challenge")),
  username: "testuser",
  userId: Array.from(new TextEncoder().encode("testuser-id")),
  salt: Array.from(new TextEncoder().encode("test-salt")),
});
```

### Login Passkey

```typescript
const result = await invoke("plugin:macos-passkey|login_passkey", {
  domain: "<your-associated-domain>",
  challenge: Array.from(new TextEncoder().encode("login-test-challenge")),
  salt: Array.from(new TextEncoder().encode("test-salt")),
});
```

## License

Licensed under either of

 * Apache License, Version 2.0, ([LICENSE-APACHE](LICENSE-APACHE) or http://www.apache.org/licenses/LICENSE-2.0)
 * MIT license ([LICENSE-MIT](LICENSE-MIT) or http://opensource.org/licenses/MIT)

at your option.
