// OWNER: Madiha Shahid
// Hero: props-driven banner (assignment requirement: data props se aana chahiye,
// component ke andar hard-code nahi).
// Props: title, subtitle, description, buttonText

import { Placeholder } from "./Placeholder";

export function Hero({ title, subtitle, description, buttonText }) {
  // TODO (Madiha): asli hero banao (background, bara heading, button jo #menu par le jaye)
  return (
    <Placeholder name="Hero" owner="Madiha">
      <p className="mt-2">
        {title} | {subtitle} | {description} | [{buttonText}]
      </p>
    </Placeholder>
  );
}
