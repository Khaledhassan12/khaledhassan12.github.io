# khaledhassan12.github.io

The host for Tune 13 party invites. It is not a web player and has no build
step: plain HTML, one small script, no tracking, nothing fetched from anywhere.

- `/invite/<CODE>` is the invite link the app puts in every share message.
  GitHub Pages has no rewrites, so those addresses are answered by `404.html`,
  which reads the code out of the address. The status code is 404; the page is
  the invite page.
- `/.well-known/assetlinks.json` is what Android reads to let a tap on an
  invite open the app instead of a browser. It must be served from the root of
  the host, which is why this is a user site (`<user>.github.io`) and not a
  project page. `.nojekyll` is required, or Pages will not publish the
  `.well-known` directory at all.
- `/` is a small landing page with the download link.

## The fingerprint

`assetlinks.json` names the SHA-256 of the release signing certificate, taken
from the APK published at
https://github.com/Khaledhassan12/TUNE-13/releases/latest (TUNE-13-release.apk):

    subject   O = Khaledhassan12, CN = TUNE-13
    sha256    D6:DD:63:B0:13:96:6B:4F:A4:53:FD:98:AD:CE:CC:6F:E5:14:53:64:9F:48:B7:A7:60:2D:EB:3D:AC:EB:88:A0

The APK is signed with the v2 scheme only, so there is no `META-INF/*.RSA` to
read: the certificate was taken out of the APK Signing Block and checked two
ways, by hashing the DER and with `openssl x509 -fingerprint -sha256`. The
certificate's public key is the key that signed the APK. The TV package is
listed with the same fingerprint because `app` and `tv` sign from the same
keystore properties; there is no published TV APK to read it from directly.

If the app is ever signed with a new key, this file has to change in the same
release, or taps on an invite stop opening the app.
