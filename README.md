# Noor Agent — নূর এজেন্ট

প্রত্যেক মানুষের নিজের মতো ব্যক্তিগত AI সহকারী। ইউজার যা শেখাবে, যা বলবে,
সহকারী ঠিক তেমনভাবে personalized হয়ে যাবে। কম্পিউটারে ইউজার যা করে,
কথা বললেই এজেন্ট তা করে দেবে — পাশে মানুষের মতো অ্যাভাটার, বাংলায় কথা।

- সাধারণ কম্পিউটারে চলবে (4GB RAM)
- ফ্রি, অ্যাডসহ; ভারী ব্যবহারকারীদের জন্য পেইড
- Windows প্রথমে, মোবাইল পরে

## এই repo কীভাবে কাজ করে
এটা overlay repo: মূল এজেন্টের কোড upstream
[Hermes Agent](https://github.com/NousResearch/hermes-agent) (MIT) থেকে
build-এর সময় টানা হয়, তারপর `scripts/apply-branding.mjs` দিয়ে
Noor Agent ব্র্যান্ডিং বসে। ভেতরের কোডের নাম বদলানো হয় না, তাই
upstream আপডেট সহজে নেওয়া যায়। নিজের ফিচার `noor/` ফোল্ডারে।

## Installer বানানো
GitHub Actions workflow `.github/workflows/build-windows.yml` —
push বা manual run হলেই Windows installer build হয়ে artifact হিসেবে
পাওয়া যাবে।

## লাইসেন্স
MIT — মূল কোড © Nous Research, কপিরাইট নোটিশ `LICENSE`-এ রাখা আছে।
Hermes নাম/লোগো এই প্রকল্পের ব্র্যান্ড নয়।
