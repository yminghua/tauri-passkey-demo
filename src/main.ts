import { invoke } from "@tauri-apps/api/core";

async function registerPasskey() {
  try {
    const result = await invoke("plugin:macos-passkey|register_passkey", {
      domain: "yminghua.github.io",
      challenge: Array.from(new TextEncoder().encode("register-test-challenge")),
      username: "testuser",
      userId: Array.from(new TextEncoder().encode("testuser-id")),
      salt: Array.from(new TextEncoder().encode("test-salt")),
    });
    console.log("Registration result:", result);
  } catch (e) {
    console.error("Registration error:", e);
  }
}

async function loginPasskey() {
  try {
    const result = await invoke("plugin:macos-passkey|login_passkey", {
      domain: "yminghua.github.io",
      challenge: Array.from(new TextEncoder().encode("login-test-challenge")),
      salt: Array.from(new TextEncoder().encode("test-salt")),
    });
    console.log("Login result:", result);
  } catch (e) {
    console.error("Login error:", e);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  document
    .querySelector("#register-passkey")
    ?.addEventListener("click", registerPasskey);

  document
    .querySelector("#login-passkey")
    ?.addEventListener("click", loginPasskey);
});
