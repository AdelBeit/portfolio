# Portfolio

This is made to showcase my technical abilities and creative capacity. It will house all my noteworthy projects as well as my contact info.

This project was made possible with the following technologies:

- Next.js
- TypeScript
- React
- Zustand
- react-sound
- Figma (design)

I'm proud to say all graphics are scalable SVGs, and aside from the branded icons, all other SVGs have been handwritten and animated!

Additionally, all the JS/CSS animations are hand-coded and dependency-free. The project as a whole is largely independent of third-party libraries, as the goal was to showcase my abilities, not others'. The exception is the glitch text effect; shout out to [Matt Gross](https://codepen.io/mattgrosswork/pen/VwprebG) for this sleek CSS animation!

Check it out!

[Adelbeit.com](https://adelbeit.com)

The design process took considerable time and effort, and the design went through multiple iterations. My creative process is documented in the [Figma file](https://www.figma.com/file/JUEctQmR08xNzqwN9ilOFN/Portfolio-website?node-id=0%3A1&t=MYN0w9hptbceplVJ-1).

## Planned features

- Spotify activity tracker
- Blog

## Personal bookmarks

The `/bookmarks` page uses a passcode and an HTTP-only cookie that expires after 30 days. In Vercel, add these **server-only** environment variables and redeploy:

- `BOOKMARKS_PASSCODE`: a unique, hard-to-guess passcode. Do not prefix this with `NEXT_PUBLIC_`.
- `BOOKMARKS_SESSION_SECRET`: a separate random secret at least 32 bytes long. For example, generate one locally with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.

Without both values the page remains locked. Rotate `BOOKMARKS_SESSION_SECRET` to invalidate existing cookies, including when changing the passcode. Login attempts are not rate-limited, and the project list is in this public repository, so this gate is for convenience rather than protecting confidential information.
