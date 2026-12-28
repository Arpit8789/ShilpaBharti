# Taanka by Shilpa

Next.js site for Shilpa's designer clothing, in English (`/`) and Hindi (`/hi`).

```bash
npm install
npm run dev
npm run build && npm start
```

Before going live, copy `.env.example` to `.env.local` (or set the variables on the host) and fill in `NEXT_PUBLIC_SITE_URL`. SEO links use it. Email and city are optional and stay hidden while empty.

## Where things live

| To change | Edit |
| --- | --- |
| WhatsApp number, Instagram, brand name | `src/config/site.ts` |
| Portfolio pieces | `src/content/designs.ts` |
| Collections | `src/content/collections.ts` |
| Process steps | `src/content/process.ts` |
| Customer quotes | `src/content/testimonials.ts` |
| WhatsApp message wording | `src/lib/whatsapp.ts` |
| Blouse designer options | `src/lib/blouse.ts` |
| 3D sewing machine | `src/lib/machine.ts` |

## Add a piece

1. Put a cut-out photo (transparent background, WebP, up to 1500px) in `src/assets/cut/`.
2. Import it in `src/content/designs.ts` and copy an existing entry. Every text field takes `en` and `hi`.
3. `world` is the background colour and `ink` is the text colour on it. `onRail: true` shows it on the homepage rail.
4. Add a 1200x630 share image at `public/og/<slug>.jpg`.
5. Set `aiStyled: true` on any AI-made picture so visitors see the label.

## WhatsApp

Every button opens a chat with the message already written, in the language being viewed. The visitor still presses send. The site stores nothing on a server; the jhola is kept in the visitor's own browser.

WhatsApp links cannot carry photos. On phones that support it, "Share with photos" passes them through the share sheet. Otherwise the visitor attaches them in the chat.

For instant replies from Shilpa's side, use the free WhatsApp Business app: Settings, Business tools, Greeting message. Text to paste:

> नमस्ते 🙏 टाँका में आपका स्वागत है। आपका संदेश मिल गया है। कपड़े की फ़ोटो, नाप और तारीख़ भेज दीजिए, मैं जल्द जवाब दूँगी। शिल्पा

> Namaste 🙏 Welcome to Taanka. I've got your message. Please send your fabric photo, measurements and date, and I'll reply soon. Shilpa

## Customer quotes

Add only real quotes, with permission to publish:

```ts
{ name: "Name", piece: "Blouse", quote: "Their words" }
```

## Sound credit

`public/media/machine.mp3` is edited from "Sewing machine, slow speed" (sound 1115) by Joseph Sardin, [BigSoundBank](https://bigsoundbank.com/sewing-machine-slow-speed-s1115.html), released under [CC0](https://bigsoundbank.com/licenses.html).
