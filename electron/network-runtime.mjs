export const NETWORK_RELEASE_TAG = "v1.1.13";
export const NETWORK_ENGINE_DIRECTORY = `transmission-4.1.5-network-${NETWORK_RELEASE_TAG}`;
export const NETWORK_BUILD_RUN = 49849761159;
export const NETWORK_BUILD_COMMIT = "9476d857025ab6aeba5bd8a4d82b795bb7add37c";
export const NETWORK_COMPONENTS = Object.freeze([
  {
    "name": "openssl",
    "version": "3.5.10",
    "archive": "OpenSSL-3.5.10-windows-x64.zip",
    "sha256": "cc5a9b6083737e11b5deeb57485e5ce82d23972db9eadee874a934d24608696f",
    "files": {
      "libcrypto-3-x64.dll": "2f9313ef0edd79519f7adc28c015b01cc8181f97f828b9c9ef202efc42f5f4da",
      "libssl-3-x64.dll": "30d467963bbfb3bd6b0e5e03474557b62e5f21ae80eeb571aeeb48c3068731cb",
      "LICENSE.txt": "7d5450cb2d142651b8afa315b5f238efc805dad827d91ba367d8516bc9d49e7a",
      "BUILD.json": "cb4982d508a1da743f53d3c4c3c8943fe4e8fd2c66630713afb7fde7ffbff77d"
    },
    "sourceUrl": "https://github.com/openssl/openssl/releases/download/openssl-3.5.10/openssl-3.5.10.tar.gz",
    "sourceSha256": "809c73022dfbda5dc7c6c6908cb838d59cbbace61c02f4e6b5cbf0b3c456ca03"
  },
  {
    "name": "curl",
    "version": "8.24.0",
    "archive": "Curl-8.24.0-zlib-1.4-windows-x64.zip",
    "sha256": "e11f93a5b5a2ec7c7f1b3c2bdc445b5db582d0cd15652df24da836a9637b8901",
    "files": {
      "libcurl.dll": "a6769a1d61519236348508e3eb752de7c87c1918afc27eb44853cbfa2948e04b",
      "LICENSE.txt": "82f2f4427d6545ee5aaac4f0b80428da6cc8ba41c2cf5da3a03680ec327b9681",
      "ZLIB-LICENSE.txt": "e32ff4e00d9d94930537635291da39e7e612703334bf6fde8c7f1686fe8a45a2",
      "BUILD.json": "c5691385f60fc788f78f45a631d94dff6625cb8eab8399f7319e71e438f6bd4d"
    },
    "sourceUrl": "https://github.com/curl/curl/releases/download/curl-8_24_0/curl-8.24.0.tar.xz",
    "sourceSha256": "fc2186817a3966cc99567da5d7284bcd5ed0538d654a634f666ebeeeebe4b174",
    "zlib": "1.4",
    "zlibSourceSha256": "02dd159783677a749c04adbdd02b55b8a2bcc7e054f51b76b549199a916ad584"
  }
]);
export const NETWORK_DLLS = Object.freeze(Object.fromEntries(NETWORK_COMPONENTS.flatMap(component => Object.entries(component.files).filter(([name]) => name.endsWith(".dll")))));
